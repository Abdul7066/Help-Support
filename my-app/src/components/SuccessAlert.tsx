import React from 'react';
import {
  Alert,
  AlertTitle,
  Slide,
  Box,
  IconButton,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';

interface SuccessAlertProps {
  open: boolean;
  onClose: () => void;
}

const SuccessAlert: React.FC<SuccessAlertProps> = ({ open, onClose }) => {
  return (
    <Slide direction="left" in={open} mountOnEnter unmountOnExit>
      <Box
        sx={{
          position: 'fixed',
          bottom: 120,
          right: 24,
          zIndex: 2000,
          minWidth: '300px',
        }}
      >
        <Alert
          icon={<CheckCircleIcon fontSize="inherit" />}
          severity="success"
          sx={{
            backgroundColor: '#d4edda',
            color: '#155724',
            border: '1px solid #c3e6cb',
            borderRadius: 2,
            '& .MuiAlert-icon': {
              color: '#28a745',
            },
            '& .MuiAlert-message': {
              flex: 1,
            },
          }}
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={onClose}
              sx={{
                color: '#155724',
              }}
            >
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
        >
          <AlertTitle sx={{ fontWeight: 600, mb: 0.5 }}>Success</AlertTitle>
          Your Concern has been Submitted!
        </Alert>
      </Box>
    </Slide>
  );
};

export default SuccessAlert;