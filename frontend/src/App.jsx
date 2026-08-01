import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import { Search, Upload, FileText, Download, Trash2, Edit, Sparkles, X, Eye, Database, BarChart3, ListFilter } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = 'http://localhost:5001/api/pdfs';

function App() {
  const [pdfs, setPdfs] = useState([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentPdf, setCurrentPdf] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPdfs = async () => {
    try {
      const response = await axios.get(`${API_URL}?search=${search}`);
      setPdfs(response.data);
    } catch (error) {
      toast.error('Failed to fetch PDFs');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPdfs();
  }, [search]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this PDF?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      toast.success('PDF deleted successfully', {
        style: { background: '#1e1b4b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }
      });
      fetchPdfs();
    } catch (error) {
      toast.error('Failed to delete PDF');
    }
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Compute Statistics
  const totalStorage = useMemo(() => pdfs.reduce((acc, pdf) => acc + pdf.size, 0), [pdfs]);
  const totalPdfs = pdfs.length;

  // Sorting Logic
  const sortedPdfs = useMemo(() => {
    return [...pdfs].sort((a, b) => {
      if (sortBy === 'date') return new Date(b.upload_date) - new Date(a.upload_date);
      if (sortBy === 'size') return b.size - a.size;
      if (sortBy === 'name') return a.title.localeCompare(b.title);
      return 0;
    });
  }, [pdfs, sortBy]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen text-slate-100 p-4 sm:p-8 font-sans selection:bg-purple-500/30">
      <Toaster position="top-right" />
      
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-2xl shadow-purple-900/20"
        >
          <div className="flex items-center gap-4">
            <div className="p-3.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl text-white shadow-lg shadow-purple-500/30">
              <Sparkles size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 to-purple-200 tracking-tight">Nebula PDFs</h1>
              <p className="text-sm text-indigo-200/60 font-medium">Out-of-this-world Organizer</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-center">
            <div className="relative w-full sm:w-72 md:w-80 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-300/50 group-focus-within:text-purple-400 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search documents..." 
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-white/10 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 bg-black/20 text-white placeholder:text-indigo-200/30 transition-all shadow-inner"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsUploadModalOpen(true)}
              className="w-full sm:w-auto flex justify-center items-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium rounded-2xl transition-all shadow-lg shadow-purple-600/20 border border-white/10"
            >
              <Upload size={20} />
              <span>Upload</span>
            </motion.button>
          </div>
        </motion.header>

        {/* Dashboard Tools & Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Stats Widgets */}
          <div className="col-span-1 md:col-span-2 grid grid-cols-2 gap-6">
            <div className="bg-white/5 backdrop-blur-md p-5 rounded-3xl border border-white/10 flex items-center gap-4 shadow-lg shadow-black/10">
              <div className="p-3 bg-indigo-500/20 text-indigo-300 rounded-2xl border border-indigo-500/30">
                <BarChart3 size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-indigo-200/60">Total Documents</p>
                <p className="text-2xl font-bold text-white">{totalPdfs}</p>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-5 rounded-3xl border border-white/10 flex items-center gap-4 shadow-lg shadow-black/10">
              <div className="p-3 bg-purple-500/20 text-purple-300 rounded-2xl border border-purple-500/30">
                <Database size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-indigo-200/60">Storage Used</p>
                <p className="text-2xl font-bold text-white">{formatSize(totalStorage)}</p>
              </div>
            </div>
          </div>

          {/* Sorting Dropdown */}
          <div className="col-span-1 flex items-center justify-end bg-white/5 backdrop-blur-md p-5 rounded-3xl border border-white/10 shadow-lg shadow-black/10">
            <div className="flex items-center gap-3 w-full">
              <div className="p-2.5 bg-white/5 text-indigo-300 rounded-xl border border-white/10">
                <ListFilter size={20} />
              </div>
              <div className="flex flex-col w-full">
                <label className="text-xs font-semibold text-indigo-200/50 mb-1 uppercase tracking-wider">Sort By</label>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-transparent text-white font-medium focus:outline-none cursor-pointer appearance-none"
                  style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2394a3b8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right .7em top 50%', backgroundSize: '.65em auto', paddingRight: '20px' }}
                >
                  <option value="date" className="bg-slate-900">Upload Date (Newest)</option>
                  <option value="size" className="bg-slate-900">File Size (Largest)</option>
                  <option value="name" className="bg-slate-900">Alphabetical (A-Z)</option>
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        <main>
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
            </div>
          ) : sortedPdfs.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="col-span-full py-32 flex flex-col items-center justify-center text-indigo-200/50 bg-white/5 backdrop-blur-md rounded-3xl border border-white/5 border-dashed"
            >
              <FileText size={64} className="mb-6 opacity-20" />
              <p className="text-xl font-medium text-indigo-200/70">No stellar documents found.</p>
              <p className="text-sm mt-2">Upload some files to expand your universe.</p>
            </motion.div>
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {sortedPdfs.map(pdf => (
                <motion.div 
                  key={pdf.id} 
                  variants={itemVariants}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="bg-white/5 backdrop-blur-xl p-5 rounded-3xl border border-white/10 hover:border-purple-500/30 transition-all group relative overflow-hidden flex flex-col h-full shadow-xl shadow-black/20"
                >
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="flex items-start justify-between mb-5 relative z-10">
                    <div className="p-3 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-purple-300 rounded-2xl border border-white/5 group-hover:from-indigo-500/30 group-hover:to-purple-500/30 transition-colors">
                      <FileText size={28} />
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => { setCurrentPdf(pdf); setIsEditModalOpen(true); }}
                        className="p-2 text-indigo-200/50 hover:text-purple-300 hover:bg-white/10 rounded-xl transition-colors backdrop-blur-md"
                        title="Edit Metadata"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(pdf.id)}
                        className="p-2 text-indigo-200/50 hover:text-pink-400 hover:bg-white/10 rounded-xl transition-colors backdrop-blur-md"
                        title="Delete PDF"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-lg text-slate-100 line-clamp-2 mb-2 tracking-wide leading-tight group-hover:text-purple-100 transition-colors" title={pdf.title}>{pdf.title}</h3>
                  
                  <div className="mt-auto pt-4 space-y-4">
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-purple-500/10 text-purple-200 border border-purple-500/20 rounded-lg backdrop-blur-md">
                      {pdf.category}
                    </span>
                    
                    <div className="flex justify-between items-center text-xs text-indigo-200/60 font-medium">
                      <span>{formatSize(pdf.size)}</span>
                      <span>{format(new Date(pdf.upload_date), 'MMM d, yyyy')}</span>
                    </div>
                    
                    <div className="flex gap-2 mt-2">
                      <a 
                        href={`${API_URL}/preview/${pdf.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-purple-500/10 hover:bg-purple-500/20 text-purple-200 rounded-xl transition-colors text-sm font-semibold border border-purple-500/20"
                        title="Preview in Browser"
                      >
                        <Eye size={16} /> Preview
                      </a>
                      <a 
                        href={`${API_URL}/download/${pdf.id}`}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/5 hover:bg-white/10 text-indigo-100 rounded-xl transition-colors text-sm font-semibold border border-white/5 hover:border-white/10"
                        title="Download File"
                      >
                        <Download size={16} /> Save
                      </a>
                    </div>
                  </div>
                  
                  <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 blur-xl z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </main>
      </div>

      <AnimatePresence>
        {isUploadModalOpen && (
          <UploadModal 
            onClose={() => setIsUploadModalOpen(false)} 
            onSuccess={fetchPdfs} 
          />
        )}
        
        {isEditModalOpen && currentPdf && (
          <EditModal 
            pdf={currentPdf} 
            onClose={() => { setIsEditModalOpen(false); setCurrentPdf(null); }} 
            onSuccess={fetchPdfs} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function UploadModal({ onClose, onSuccess }) {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return toast.error('Please select a file', { style: { background: '#1e1b4b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }});

    const formData = new FormData();
    formData.append('file', file);
    if (title) formData.append('title', title);
    if (category) formData.append('category', category);

    setUploading(true);
    try {
      await axios.post(`${API_URL}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('File uploaded successfully', { style: { background: '#1e1b4b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }});
      onSuccess();
      onClose();
    } catch (error) {
      toast.error('Failed to upload file', { style: { background: '#1e1b4b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }});
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={onClose} 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-[#111322] border border-white/10 rounded-3xl w-full max-w-md p-7 shadow-2xl shadow-purple-900/30 relative z-10"
      >
        <button onClick={onClose} className="absolute right-5 top-5 text-indigo-200/50 hover:text-white transition-colors">
          <X size={20} />
        </button>
        <h2 className="text-2xl font-bold text-white mb-6">Upload Document</h2>
        
        <form onSubmit={handleUpload} className="space-y-5">
          <div className="relative group">
            <label className="block text-sm font-semibold text-indigo-200/70 mb-2">Select File *</label>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer bg-white/5 hover:bg-white/10 hover:border-purple-500/50 transition-all">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-8 h-8 mb-3 text-indigo-400 group-hover:text-purple-400 transition-colors" />
                  <p className="mb-1 text-sm text-indigo-200"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-indigo-200/50">PDF files only</p>
                </div>
                <input 
                  type="file" 
                  accept=".pdf" 
                  className="hidden"
                  onChange={(e) => setFile(e.target.files[0])}
                  required
                />
              </label>
            </div>
            {file && <p className="mt-2 text-sm text-purple-300 text-center font-medium">{file.name}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-indigo-200/70 mb-2">Title (Optional)</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500/50 bg-black/30 text-white placeholder:text-indigo-200/30 transition-all"
              placeholder="Leave blank to use filename"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-indigo-200/70 mb-2">Category (Optional)</label>
            <input 
              type="text" 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500/50 bg-black/30 text-white placeholder:text-indigo-200/30 transition-all"
              placeholder="e.g. Invoices, Reports"
            />
          </div>
          
          <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-white/5">
            <button 
              type="button" 
              onClick={onClose}
              className="px-5 py-2.5 text-indigo-200 hover:bg-white/5 rounded-xl transition-colors font-medium"
            >
              Cancel
            </button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              disabled={uploading}
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl transition-all font-semibold disabled:opacity-50 shadow-lg shadow-purple-600/20"
            >
              {uploading ? 'Uploading...' : 'Upload File'}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function EditModal({ pdf, onClose, onSuccess }) {
  const [title, setTitle] = useState(pdf.title);
  const [category, setCategory] = useState(pdf.category);
  const [updating, setUpdating] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await axios.put(`${API_URL}/${pdf.id}`, { title, category });
      toast.success('Metadata updated successfully', { style: { background: '#1e1b4b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }});
      onSuccess();
      onClose();
    } catch (error) {
      toast.error('Failed to update metadata', { style: { background: '#1e1b4b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }});
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={onClose} 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-[#111322] border border-white/10 rounded-3xl w-full max-w-md p-7 shadow-2xl shadow-purple-900/30 relative z-10"
      >
        <button onClick={onClose} className="absolute right-5 top-5 text-indigo-200/50 hover:text-white transition-colors">
          <X size={20} />
        </button>
        <h2 className="text-2xl font-bold text-white mb-6">Edit Document</h2>
        
        <form onSubmit={handleUpdate} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-indigo-200/70 mb-2">Title</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500/50 bg-black/30 text-white placeholder:text-indigo-200/30 transition-all"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-indigo-200/70 mb-2">Category</label>
            <input 
              type="text" 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500/50 bg-black/30 text-white placeholder:text-indigo-200/30 transition-all"
            />
          </div>
          
          <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-white/5">
            <button 
              type="button" 
              onClick={onClose}
              className="px-5 py-2.5 text-indigo-200 hover:bg-white/5 rounded-xl transition-colors font-medium"
            >
              Cancel
            </button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              disabled={updating}
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl transition-all font-semibold disabled:opacity-50 shadow-lg shadow-purple-600/20"
            >
              {updating ? 'Saving...' : 'Save Changes'}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default App;
