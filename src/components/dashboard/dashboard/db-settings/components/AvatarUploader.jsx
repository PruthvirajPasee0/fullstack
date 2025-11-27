import React, { useState, useRef } from 'react';

const AvatarUploader = ({ formData, setFormData }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  // Handle image change
  const handleImageChange = (file) => {
    if (file && file.type.startsWith('image/')) {
      setUploading(true);
      
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = {
          file: e.target.result,
          name: file.name,
          size: file.size,
          type: file.type,
          lastModified: file.lastModified
        };
        
        setFormData(prevData => ({
          ...prevData,
          image: imageData
        }));
        setUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) handleImageChange(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) handleImageChange(file);
  };

  const handleClick = () => fileInputRef.current.click();

  const removeImage = () => {
    setFormData(prevData => ({
      ...prevData,
      image: ""
    }));
  };

  const getImageSrc = () => {
    if (!formData.image) return null;
    
    if (typeof formData.image === 'string') {
      try {
        const parsed = JSON.parse(formData.image);
        return parsed.file || parsed;
      } catch {
        return formData.image;
      }
    }
    
    if (typeof formData.image === 'object' && formData.image.file) {
      return formData.image.file;
    }
    
    return null;
  };

  const imageSrc = getImageSrc();

  return (
    <div style={{ marginBottom: '24px' }}>
      <label style={{
        display: 'block',
        marginBottom: '12px',
        fontSize: '16px',
        fontWeight: '600',
        color: '#374151'
      }}>
        Profile Picture
      </label>
      
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flexWrap: 'wrap'
      }}>
        {/* Avatar Display */}
        <div style={{
          position: 'relative',
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '3px solid #E5E7EB',
          background: imageSrc ? 'transparent' : '#F3F4F6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {imageSrc ? (
            <img
              src={imageSrc}
              alt="Profile"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          ) : (
            <div style={{
              fontSize: '40px',
              color: '#9CA3AF'
            }}>
              👤
            </div>
          )}
          
          {imageSrc && (
            <button
              type="button"
              onClick={removeImage}
              style={{
                position: 'absolute',
                top: '-6px',
                right: '-6px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: '#EF4444',
                color: 'white',
                border: '2px solid white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: 'bold',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
              }}
              onMouseOver={(e) => e.target.style.background = '#DC2626'}
              onMouseOut={(e) => e.target.style.background = '#EF4444'}
            >
              ×
            </button>
          )}
        </div>

        {/* Upload Area - Made more compact */}
        <div style={{ flex: 1, minWidth: '240px' }}>
          <div
            style={{
              border: `2px dashed ${dragActive ? '#C21E56' : '#D1D5DB'}`,
              borderRadius: '8px',
              padding: '12px 10px',
              textAlign: 'center',
              background: dragActive ? 'rgba(194, 30, 86, 0.05)' : '#F9FAFB',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={handleClick}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInputChange}
              style={{ display: 'none' }}
            />
            
            {uploading ? (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                color: '#C21E56'
              }}>
                <div style={{
                  width: '18px',
                  height: '18px',
                  border: '2px solid #C21E56',
                  borderTop: '2px solid transparent',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
                Uploading...
              </div>
            ) : (
              <>
                <div style={{
                  fontSize: '32px',
                  marginBottom: '12px',
                  color: dragActive ? '#C21E56' : '#9CA3AF'
                }}>
                  📷
                </div>
                <div style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '6px'
                }}>
                  {dragActive ? 'Drop your image here' : 'Click to upload or drag and drop'}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: '#6B7280'
                }}>
                  PNG, JPG, JPEG up to 10MB
                </div>
              </>
            )}
          </div>
          
          {imageSrc && (
            <div style={{
              marginTop: '12px',
              padding: '8px 12px',
              background: '#F0FDF4',
              border: '1px solid #BBF7D0',
              borderRadius: '6px',
              color: '#166534',
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span>✅</span>
              Image uploaded successfully
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AvatarUploader;