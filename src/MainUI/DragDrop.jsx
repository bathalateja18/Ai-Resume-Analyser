
import React, { useState } from 'react';
import { Upload, message } from 'antd';
import {
  FileAddOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined
} from '@ant-design/icons';

import './dragdrop.css';

const { Dragger } = Upload;

const DragDrop = () => {
  const [fileInfo, setFileInfo] = useState(null);

  const formatSize = (bytes) => {
    return (bytes / 1024).toFixed(0) + ' KB';
  };

  const beforeUpload = (file) => {
    const isAllowed =
      file.name.toLowerCase().endsWith('.pdf') ||
      file.name.toLowerCase().endsWith('.docx');

    const isWithinLimit = file.size <= 5 * 1024 * 1024;

    if (!isAllowed || !isWithinLimit) {
      setFileInfo({
        name: file.name,
        size: file.size,
        status: 'error'
      });

      message.error(
        !isAllowed
          ? 'Only PDF and DOCX files are allowed.'
          : 'File size must be less than 5 MB.'
      );

      return Upload.LIST_IGNORE;
    }

    setFileInfo({
      name: file.name,
      size: file.size,
      status: 'ready'
    });

    message.success('Resume validated successfully.');

    // Prevent automatic upload
    return false;
  };

  // Simulate Valid PDF
  const simulateValid = () => {
    setFileInfo({
      name: 'Alex_Chen_Frontend_2026.pdf',
      size: 248 * 1024,
      status: 'ready'
    });
  };

  // Simulate Invalid File
  const simulateInvalid = () => {
    setFileInfo({
      name: 'Invalid_Resume.exe',
      size: 120 * 1024,
      status: 'error'
    });
  };

  return (
    <div className="resume-card">

      {/* Heading */}

      <div className="resume-header">
        <h3>1. Upload Resume</h3>

        <p>
          Select a PDF or DOCX resume to parse skills and experience.
        </p>
      </div>

      {/* Drag and Drop */}

      <Dragger
        className="resume-dragger"
        name="file"
        multiple={false}
        accept=".pdf,.docx"
        showUploadList={false}
        beforeUpload={beforeUpload}
      >
        <div className="upload-content">

          <div className="upload-icon">
            <FileAddOutlined />
          </div>

          <p className="upload-title">
            Click to browse or drag & drop
          </p>

          <p className="upload-description">
            Supports .PDF and .DOCX up to 5 MB
          </p>

        </div>
      </Dragger>

      {/* Validation Result - Always Reserved Space */}

      <div className="validation-container">

        {fileInfo && (
          <div className={`file-status ${fileInfo.status}`}>

            <div className="file-details">

              {fileInfo.status === 'ready' ? (
                <CheckCircleOutlined className="status-icon" />
              ) : (
                <CloseCircleOutlined className="status-icon error-icon" />
              )}

              <div className="file-info">

                <div className="file-name">
                  {fileInfo.name}
                </div>

                <div className="file-size">
                  {formatSize(fileInfo.size)} ·
                  {fileInfo.status === 'ready'
                    ? ' PDF validated & ready'
                    : ' Invalid file'}
                </div>

              </div>

              <span className={`status-label ${fileInfo.status}`}>
                {fileInfo.status === 'ready' ? 'Ready' : 'Invalid'}
              </span>

            </div>

            <div className="progress-track">
              <div className={`progress-fill ${fileInfo.status}`} />
            </div>

          </div>
        )}

      </div>

      {/* Simulation Buttons - Always at Bottom */}

      <div className="simulation">

        <span className="simulation-label">
          Simulate validation:
        </span>

        <div className="simulation-buttons">

          <button
            className="valid-btn"
            onClick={simulateValid}
            type="button"
          >
            Valid PDF
          </button>

          <button
            className="invalid-btn"
            onClick={simulateInvalid}
            type="button"
          >
            Invalid File
          </button>

        </div>

      </div>

    </div>
  );
};

export default DragDrop;
