
import express from 'express';

import {
  createDonation,
  getAvailableDonations,
  claimDonation,
  assignVolunteer,
  getAssignedDonations,
  updateDonationStatus,
  getMyDonations,
  getMyClaims,
  getDonationStats,
  cancelDonation
} from '../controllers/donationController.js';
import {
  protect,
  authorizeRoles
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Only donors can create donations
router.post(
  '/',
  protect,
  authorizeRoles('donor'),
  createDonation
);

// Only NGOs can view available donations
router.get(
  '/available',
  protect,
  authorizeRoles('ngo'),
  getAvailableDonations
  

);

// Only NGOs can claim donations
router.patch(
  '/:id/claim',
  protect,
  authorizeRoles('ngo'),
  claimDonation
);

// Only NGOs can assign volunteers
router.patch(
  '/:id/assign-volunteer',
  protect,
  authorizeRoles('ngo'),
  assignVolunteer
);
// Only volunteers can view their assigned donations
router.get(
  '/my-assignments',
  protect,
  authorizeRoles('volunteer'),
  getAssignedDonations
);
// Only volunteers can update their assigned donation status
router.patch(
  '/:id/status',
  protect,
  authorizeRoles('volunteer'),
  updateDonationStatus
);
// Only donors can view their own donations
router.get(
  '/my-donations',
  protect,
  authorizeRoles('donor'),
  getMyDonations
);
// Only NGOs can view their claimed donations
router.get(
  '/my-claims',
  protect,
  authorizeRoles('ngo'),
  getMyClaims
);
// Only admins can view donation statistics
router.get(
  '/admin/stats',
  protect,
  authorizeRoles('admin'),
  getDonationStats
);
// Only donors can cancel their own donations
router.patch(
  '/:id/cancel',
  protect,
  authorizeRoles('donor'),
  cancelDonation
);
export default router;
