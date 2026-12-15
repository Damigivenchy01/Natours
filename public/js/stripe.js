/* eslint-disable */
import axios from 'axios';
import { showAlert } from './alerts';

// const stripe = Stripe(
//   'pk_test_51SdaSWQcDb5jjDfOMSpi0SqPXTBJ8FJlaIn5rTR3jJduu5VwZZDorOJZN3iJUlvGbQN8S2rptwfLdSyCNLUYHove000QAcmEZf',
// );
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
