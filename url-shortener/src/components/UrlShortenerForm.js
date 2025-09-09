import React, { useState } from 'react';
import { TextField, Button, Grid } from '@mui/material';
import { useLogger } from '../context/LoggingContext';

const UrlShortenerForm = ({ onShorten }) => {
  const [urls, setUrls] = useState([{ url: '', validity: '', shortcode: '' }]);
  const { log } = useLogger();

  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const addField = () => {
    if (urls.length < 5) setUrls([...urls, { url: '', validity: '', shortcode: '' }]);
  };

  const handleSubmit = e => {
    e.preventDefault();

    const valid = urls.every(u => u.url && /^https?:\/\//.test(u.url));
    if (!valid) {
      alert('Invalid URL(s).');
      return;
    }
    log('Submitting URLs for shortening', urls);
    onShorten(urls);
  };

  return (
    <form onSubmit={handleSubmit}>
      {urls.map((u, i) => (
        <Grid container spacing={2} key={i} sx={{ mb: 2 }}>
          <Grid item xs={5}>
            <TextField
              label="Original URL"
              fullWidth
              value={u.url}
              onChange={e => handleChange(i, 'url', e.target.value)}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              label="Validity (minutes)"
              fullWidth
              type="number"
              value={u.validity}
              onChange={e => handleChange(i, 'validity', e.target.value)}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              label="Preferred Shortcode"
              fullWidth
              value={u.shortcode}
              onChange={e => handleChange(i, 'shortcode', e.target.value)}
            />
          </Grid>
        </Grid>
      ))}
      <Button variant="outlined" onClick={addField}>Add Another URL</Button>
      <Button type="submit" variant="contained" sx={{ ml: 2 }}>Shorten</Button>
    </form>
  );
};

export default UrlShortenerForm;
