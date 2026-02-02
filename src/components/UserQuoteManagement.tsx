import React, { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, RefreshCcw, Search } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Quote {
  id: string;
  quote_number: string;
  origin: string;
  destination: string;
  service_type: 'ocean_freight' | 'air_cargo' | 'ground_transport';
  estimated_cost: number;
  estimated_transit_days: number | null;
  valid_until: string;
  status: 'pending' | 'accepted' | 'rejected' | 'expired';
  shipment_details: any;
  created_at: string;
}

interface UserQuoteManagementProps {
  language: string;
}

export const UserQuoteManagement: React.FC<UserQuoteManagementProps> = ({ language }) => {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const fetchQuotes = async () => {
    setLoading(true);
    try {
      const { data: userRes, error: userErr } = await supabase.auth.getUser();
      if (userErr) throw userErr;
      const user = userRes.user;
      if (!user) {
        setQuotes([]);
        return;
      }

      const { data, error } = await supabase
        .from('quotes' as any)
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setQuotes((data as any) || []);
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Quotes table not found. Run the Supabase migration to create it.');
        setQuotes([]);
        return;
      }
      console.error('Error fetching quotes:', error);
      toast.error('Failed to load quotes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const filteredQuotes = useMemo(() => {
    return quotes.filter((q) => {
      const matchesSearch =
        q.quote_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.destination.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || q.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [quotes, searchTerm, statusFilter]);

  const getStatusColor = (status: Quote['status']) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'expired':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatService = (service: Quote['service_type']) => {
    return service.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Quotes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Quotes
            </CardTitle>
            <CardDescription>View and track your quote requests</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={fetchQuotes}>
            <RefreshCcw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <div className="flex justify-between items-center">
            <TabsList>
              <TabsTrigger value="all">All ({quotes.length})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({quotes.filter((q) => q.status === 'pending').length})</TabsTrigger>
              <TabsTrigger value="accepted">Accepted ({quotes.filter((q) => q.status === 'accepted').length})</TabsTrigger>
            </TabsList>

            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search quotes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-input rounded-md bg-background"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
                <option value="expired">Expired</option>
              </select>
            </div>
          </div>

          <TabsContent value="all" className="mt-6">
            {filteredQuotes.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground">No quotes found</div>
            ) : (
              <div className="space-y-4">
                {filteredQuotes.map((quote) => (
                  <Card key={quote.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-6">
                        <div className="min-w-0">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <div className="font-semibold">{quote.quote_number}</div>
                            <Badge className={getStatusColor(quote.status)}>{quote.status}</Badge>
                            <Badge variant="outline">{formatService(quote.service_type)}</Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {quote.origin} → {quote.destination}
                          </div>
                          <div className="text-xs text-muted-foreground mt-2">
                            Valid until: {new Date(quote.valid_until).toLocaleDateString()}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-lg font-bold">${Number(quote.estimated_cost || 0).toFixed(2)}</div>
                          {quote.estimated_transit_days != null && (
                            <div className="text-xs text-muted-foreground">{quote.estimated_transit_days} days</div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="pending" className="mt-6">
            <div className="space-y-4">
              {filteredQuotes
                .filter((q) => q.status === 'pending')
                .map((quote) => (
                  <Card key={quote.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold">{quote.quote_number}</div>
                          <div className="text-sm text-muted-foreground">
                            {quote.origin} → {quote.destination}
                          </div>
                        </div>
                        <Badge className={getStatusColor(quote.status)}>{quote.status}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="accepted" className="mt-6">
            <div className="space-y-4">
              {filteredQuotes
                .filter((q) => q.status === 'accepted')
                .map((quote) => (
                  <Card key={quote.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold">{quote.quote_number}</div>
                          <div className="text-sm text-muted-foreground">
                            {quote.origin} → {quote.destination}
                          </div>
                        </div>
                        <Badge className={getStatusColor(quote.status)}>{quote.status}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
