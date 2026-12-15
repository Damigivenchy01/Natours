/* eslint-disable */
import axios from 'axios';
import { showAlert } from './alerts';

export const bookTour = async (tourId) => {
  try {
    const res = await axios(`/api/v1/bookings/checkout-session/${tourId}`);
    window.location.assign(res.data.session.url);
  } catch (err) {
    showAlert(
      'error',
      err.response?.data?.message || 'Could not start checkout',
    );
  }
};
