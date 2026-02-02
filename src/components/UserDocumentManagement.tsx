import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Upload, 
  Download, 
  Eye, 
  Trash2,
  Search,
  Filter,
  File,
  FileCheck,
  Shield,
  Package
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const DOCUMENTS_BUCKET = 'documents';

interface Document {
  id: string;
  shipment_id: string;
  document_type: 'bill_of_lading' | 'commercial_invoice' | 'packing_list' | 'certificate_of_origin' | 'customs_declaration' | 'insurance' | 'other';
  title: string;
  file_name: string;
  file_path: string;
  file_size: number;
  mime_type: string;
  uploaded_by: string;
  created_at: string;
}

interface UserDocumentManagementProps {
  language: string;
}

export const UserDocumentManagement: React.FC<UserDocumentManagementProps> = ({ language }) => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const { data: userRes, error: userErr } = await supabase.auth.getUser();
      if (userErr) throw userErr;
      const user = userRes.user;
      if (!user) {
        setDocuments([]);
        return;
      }

      const { data, error } = await supabase
        .from('documents' as any)
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDocuments((data as any) || []);
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Documents table not found. Run the Supabase migration to create it.');
        setDocuments([]);
        return;
      }
      console.error('Error fetching documents:', error);
      toast.error('Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'bill_of_lading': return <FileText className="w-5 h-5" />;
      case 'commercial_invoice': return <FileCheck className="w-5 h-5" />;
      case 'packing_list': return <Package className="w-5 h-5" />;
      case 'certificate_of_origin': return <Shield className="w-5 h-5" />;
      case 'customs_declaration': return <File className="w-5 h-5" />;
      case 'insurance': return <Shield className="w-5 h-5" />;
      default: return <File className="w-5 h-5" />;
    }
  };

  const getDocumentTypeColor = (type: string) => {
    switch (type) {
      case 'bill_of_lading': return 'bg-blue-100 text-blue-800';
      case 'commercial_invoice': return 'bg-green-100 text-green-800';
      case 'packing_list': return 'bg-yellow-100 text-yellow-800';
      case 'certificate_of_origin': return 'bg-purple-100 text-purple-800';
      case 'customs_declaration': return 'bg-red-100 text-red-800';
      case 'insurance': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const { data: userRes, error: userErr } = await supabase.auth.getUser();
      if (userErr) throw userErr;
      const user = userRes.user;
      if (!user) {
        toast.error('You must be signed in to upload documents');
        return;
      }

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const filePath = `${user.id}/${Date.now()}-${safeName}`;

      const { error: uploadErr } = await supabase.storage
        .from(DOCUMENTS_BUCKET)
        .upload(filePath, file, {
          contentType: file.type,
          upsert: false,
        });
      if (uploadErr) throw uploadErr;

      const { error: insertErr } = await supabase.from('documents' as any).insert({
        shipment_id: crypto.randomUUID(),
        user_id: user.id,
        document_type: 'other',
        title: file.name,
        file_name: file.name,
        file_path: filePath,
        file_size: file.size,
        mime_type: file.type,
        uploaded_by: user.id,
      } as any);

      if (insertErr) throw insertErr;

      toast.success('Document uploaded successfully');
      await fetchDocuments();
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Documents table not found. Run the Supabase migration to create it.');
        return;
      }
      if (String(error?.message || '').toLowerCase().includes('bucket') || error?.statusCode === '404') {
        toast.error(`Storage bucket "${DOCUMENTS_BUCKET}" not found. Create it in Supabase Storage.`);
        return;
      }
      console.error('Error uploading document:', error);
      toast.error('Failed to upload document');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  const downloadDocument = async (document: Document) => {
    try {
      const { data, error } = await supabase.storage
        .from(DOCUMENTS_BUCKET)
        .createSignedUrl(document.file_path, 60);

      if (error) throw error;
      if (!data?.signedUrl) throw new Error('Failed to create signed URL');

      window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
    } catch (error: any) {
      if (String(error?.message || '').toLowerCase().includes('bucket') || error?.statusCode === '404') {
        toast.error(`Storage bucket "${DOCUMENTS_BUCKET}" not found. Create it in Supabase Storage.`);
        return;
      }
      console.error('Error downloading document:', error);
      toast.error('Failed to download document');
    }
  };

  const deleteDocument = async (document: Document) => {
    try {
      if (!confirm('Delete this document?')) return;

      const prev = documents;
      setDocuments(prev.filter((d) => d.id !== document.id));

      const { error: storageErr } = await supabase.storage.from(DOCUMENTS_BUCKET).remove([document.file_path]);
      if (storageErr) throw storageErr;

      const { error: dbErr } = await supabase.from('documents' as any).delete().eq('id', document.id);
      if (dbErr) throw dbErr;

      toast.success('Document deleted successfully');
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Documents table not found. Run the Supabase migration to create it.');
        return;
      }
      if (String(error?.message || '').toLowerCase().includes('bucket') || error?.statusCode === '404') {
        toast.error(`Storage bucket "${DOCUMENTS_BUCKET}" not found. Create it in Supabase Storage.`);
        return;
      }
      console.error('Error deleting document:', error);
      toast.error('Failed to delete document');
      fetchDocuments();
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.file_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || doc.document_type === typeFilter;
    return matchesSearch && matchesType;
  });

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Document Management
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
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Document Management
        </CardTitle>
        <CardDescription>
          Upload and manage your shipping documents
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <div className="flex justify-between items-center">
            <TabsList>
              <TabsTrigger value="all">All Documents</TabsTrigger>
              <TabsTrigger value="upload">Upload</TabsTrigger>
            </TabsList>
            
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search documents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 border border-input rounded-md bg-background"
              >
                <option value="all">All Types</option>
                <option value="bill_of_lading">Bill of Lading</option>
                <option value="commercial_invoice">Commercial Invoice</option>
                <option value="packing_list">Packing List</option>
                <option value="certificate_of_origin">Certificate of Origin</option>
                <option value="customs_declaration">Customs Declaration</option>
                <option value="insurance">Insurance</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <TabsContent value="all" className="mt-6">
            <div className="space-y-4">
              {filteredDocuments.map((document) => (
                <Card key={document.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="p-2 bg-muted rounded-lg">
                          {getDocumentIcon(document.document_type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold">{document.title}</h3>
                            <Badge className={getDocumentTypeColor(document.document_type)}>
                              {document.document_type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                            <div>File: {document.file_name}</div>
                            <div>Size: {formatFileSize(document.file_size)}</div>
                            <div>Uploaded: {formatDate(document.created_at)}</div>
                          </div>
                          <div className="text-sm text-muted-foreground mt-1">
                            Shipment: {document.shipment_id.slice(0, 8)}...
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => downloadDocument(document)}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => deleteDocument(document)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="upload" className="mt-6">
            <Card>
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Upload className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Upload Documents</h3>
                  <p className="text-muted-foreground mb-6">
                    Upload shipping documents, invoices, and other important files
                  </p>
                  
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8">
                    <input
                      type="file"
                      id="file-upload"
                      className="hidden"
                      onChange={handleFileUpload}
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                    />
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
                    >
                      {uploading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Choose Files
                        </>
                      )}
                    </label>
                    <p className="text-sm text-muted-foreground mt-4">
                      Supported formats: PDF, DOC, DOCX, XLS, XLSX, JPG, PNG
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Maximum file size: 10MB
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
