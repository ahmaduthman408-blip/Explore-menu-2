import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { fetchApi } from '../../lib/api';
import { Save, Lock, Image as ImageIcon } from 'lucide-react';

export default function SettingsManager() {
  const { settings, updateSettings } = useSettings();
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    websiteName: settings.websiteName,
    logo: settings.logo,
    aboutStory: settings.aboutStory,
    adminPassword: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, logo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    // Update general settings
    await updateSettings({
      websiteName: formData.websiteName,
      logo: formData.logo,
      aboutStory: formData.aboutStory
    });

    // Update password if changed
    if (formData.adminPassword) {
      try {
        await fetchApi('/admin-password', {
          method: 'PUT',
          body: JSON.stringify({ password: formData.adminPassword })
        });
      } catch (e) {
        console.error("Failed to update password", e);
      }
    }

    setSaving(false);
    console.log('Settings saved successfully!');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Settings</h2>
          <p className="text-slate-500 mt-1">Manage global website configuration</p>
        </div>
        <button 
          type="submit"
          disabled={saving}
          className="bg-blue-900 hover:bg-blue-800 disabled:bg-blue-400 text-white px-6 py-3 rounded-xl font-bold shadow-md flex items-center transition-colors -translate-y-0.5"
        >
          <Save className="w-5 h-5 mr-2" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="space-y-8">
        {/* General */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6 font-sans">General Appearance</h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Website Name</label>
              <input 
                type="text" 
                name="websiteName" 
                value={formData.websiteName} 
                onChange={handleInputChange} 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none max-w-md" 
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center">
                <ImageIcon className="w-4 h-4 mr-2" />
                Website Logo
              </label>
              <div className="flex items-center space-x-6">
                 <div>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleLogoUpload} 
                      className="w-full text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" 
                    />
                    <div className="mt-2 text-xs text-slate-400">Or enter URL below:</div>
                    <input 
                      type="url" 
                      name="logo" 
                      value={formData.logo} 
                      onChange={handleInputChange} 
                      placeholder="https://..."
                      className="w-full mt-2 px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none max-w-md" 
                    />
                 </div>
                 {formData.logo && (
                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                     <img src={formData.logo} alt="Logo Preview" className="h-16 object-contain" />
                   </div>
                 )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Our Story (About Us page)</label>
              <textarea 
                name="aboutStory" 
                value={formData.aboutStory} 
                onChange={handleInputChange} 
                rows={6} 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none resize-y"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6 font-sans flex items-center">
            <Lock className="w-5 h-5 mr-2 text-slate-400" /> Security
          </h3>
          
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Change Admin Password</label>
            <input 
              type="password" 
              name="adminPassword" 
              value={formData.adminPassword} 
              onChange={handleInputChange} 
              placeholder="Leave blank to keep unchanged"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none max-w-sm" 
            />
            <p className="text-xs text-slate-400 mt-2">Leave blank if you do not want to change the current password.</p>
          </div>
        </div>
      </div>
    </form>
  );
}
