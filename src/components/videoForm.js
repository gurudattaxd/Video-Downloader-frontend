import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Box } from '@mui/material';

const API_URL = "http://127.0.0.1:8000/download";

function VideoForm() {
  const [url, setUrl] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDownload = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const form = new FormData();
      form.append("url", url);
      if (start) form.append("start", start);
      if (end) form.append("end", end);

      const response = await axios.post(API_URL, form, { responseType: 'blob' });
      const href = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement('a');
      a.href = href;
      a.setAttribute('download', 'video.mp4');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      alert("Failed to download video. Please check the URL and try again.");
    }
    setLoading(false);
  };

  return (
    <Box component="form" onSubmit={handleDownload} sx={{ mt: 2, maxWidth: 600, margin: "auto" }}>
      <TextField
        label="Video Link"
        fullWidth
        required
        value={url}
        onChange={e => setUrl(e.target.value)}
        sx={{ mb: 2 }}
      />
      <TextField
        label="Start Time (seconds)"
        type="number"
        fullWidth
        value={start}
        onChange={e => setStart(e.target.value)}
        sx={{ mb: 2 }}
      />
      <TextField
        label="End Time (seconds)"
        type="number"
        fullWidth
        value={end}
        onChange={e => setEnd(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Button variant="contained" color="primary" type="submit" disabled={loading}>
        {loading ? "Downloading..." : "Download"}
      </Button>
    </Box>
  );
}

export default VideoForm;
