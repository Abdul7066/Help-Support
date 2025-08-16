import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Container,
  Paper,
  Fab,
} from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import {type FormData } from '../types';
import ChatSupport from './ChatSupport';
import SuccessAlert from './SuccessAlert';


const HelpSupport: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    trackingId: '',
    message: '',
  });
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [trackingIdError, setTrackingIdError] = useState<string>('');
  const [messageError, setMessageError] = useState<string>('');

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    // Clear errors when user starts typing
    if (name === 'trackingId') {
      setTrackingIdError('');
    } else if (name === 'message') {
      setMessageError('');
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    // Clear previous errors
    setTrackingIdError('');
    setMessageError('');
    
    let hasErrors = false;

    // Validate tracking ID
    if (!formData.trackingId.trim()) {
      setTrackingIdError('Please fill the field first');
      hasErrors = true;
    }

    // Validate message
    if (!formData.message.trim()) {
      setMessageError('Please fill the field first');
      hasErrors = true;
    } else {
      // Check word count only if message is not empty
      const wordCount = formData.message.trim().split(/\s+/).filter(word => word.length > 0).length;
      if (wordCount < 10) {
        setMessageError('Min 10 words required');
        hasErrors = true;
      }
    }

    // Only show success if no errors
    if (!hasErrors) {
      setShowSuccess(true);
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          trackingId: '',
          message: '',
        });
      }, 1000);
    }
  };

  const handleChatToggle = () => {
    setIsChatOpen(prev => !prev);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4, position: 'relative', minHeight: '100vh' }}>
      {/* Help & Support Title - Outside the box */}
      <Typography
        variant="h5"
        component="h1"
        sx={{
          mb: 3,
          color: '#333',
          fontWeight: 500,
          fontSize: '1.5rem',
        }}
      >
        Help & Support
      </Typography>

      <Paper
        elevation={0}
        sx={{
          p: 6,
          backgroundColor: '#ffffffff',
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          borderRadius: 3,
          minHeight: '600px',
        }}
      >

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          {/* Validation Error Alert */}
          {/* {validationError && (
            <Alert
              severity="error"
              onClose={handleCloseError}
              sx={{
                mb: 3,
                '& .MuiAlert-message': {
                  fontWeight: 500,
                },
              }}
            >
              {validationError}
            </Alert>
          )} */}
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
            <Typography
              variant="body1"
              sx={{
                minWidth: '140px',
                color: '#333',
                fontWeight: 500,
                mr: 3,
              }}
            >
              Tracking ID:
            </Typography>
            <TextField
              name="trackingId"
              value={formData.trackingId}
              onChange={handleInputChange}
              placeholder="Enter Tracking ID or Number"
              variant="outlined"
              size="medium"
              error={!!trackingIdError}
              helperText={trackingIdError}
              sx={{
                flex: 1,
                maxWidth: '400px',
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#efefefff',
                  borderRadius: 2,
                  '& fieldset': {
                    borderColor: trackingIdError ? '#d32f2f' : '#e0e0e0',
                  },
                  '&:hover fieldset': {
                    borderColor: trackingIdError ? '#d32f2f' : '#bdbdbd',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: trackingIdError ? '#d32f2f' : '#1976d2',
                  },
                },
                '& .MuiOutlinedInput-input': {
                  padding: '16px 14px',
                },
                '& .MuiFormHelperText-root': {
                  color: '#d32f2f',
                  marginLeft: 0,
                  marginTop: '4px',
                },
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 6 }}>
            <Typography
              variant="body1"
              sx={{
                minWidth: '140px',
                color: '#333',
                fontWeight: 500,
                mr: 3,
                mt: 2,
              }}
            >
              Message:
            </Typography>
            <TextField
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Enter Some Message Here"
              variant="outlined"
              multiline
              rows={6}
              error={!!messageError}
              helperText={messageError}
              sx={{
                flex: 1,
                maxWidth: '400px',
                color:'#dddadaff',
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#efefefff',
                  borderRadius: 2,
                  '& fieldset': {
                    borderColor: messageError ? '#d32f2f' : 'transparent',
                  },
                  '&:hover fieldset': {
                    borderColor: messageError ? '#d32f2f' : 'transparent',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: messageError ? '#d32f2f' : '#1976d2',
                  },
                },
                '& .MuiFormHelperText-root': {
                  color: '#d32f2f',
                  marginLeft: 0,
                  marginTop: '4px',
                },
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mr: 20 }}>
            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: '#1766b5ff',
                color: 'white',
                px: 4,
                py: 1.5,
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 500,
                borderRadius: 1,
                minWidth: '100px',
                '&:hover': {
                  backgroundColor: '#1565c0',
                },
              }}
            >
              Submit
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Chat Support Button */}
      <Fab
        color="primary"
        aria-label="chat"
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          backgroundColor: '#ff5722',
          color: 'white',
          '&:hover': {
            backgroundColor: '#e64a19',
          },
          zIndex: 1000,
        }}
        onClick={handleChatToggle}
      >
        <ChatIcon />
      </Fab>

      {/* Chat Support Text */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 88,
          backgroundColor: '#ff5722',
          color: 'white',
          px: 2,
          py: 1,
          borderRadius: 2,
          cursor: 'pointer',
          zIndex: 999,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
        onClick={handleChatToggle}
      >
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          Chat Support
        </Typography>
        <Box
          component="span"
          sx={{
            fontSize: '12px',
            transform: isChatOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease',
          }}
        >
          ▼
        </Box>
      </Box>

      {/* Success Alert */}
      <SuccessAlert open={showSuccess} onClose={handleCloseSuccess} />

      {/* Chat Support Component */}
      <ChatSupport open={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </Container>
  );
};

export default HelpSupport;