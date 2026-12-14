
import Donation from '../models/Donation.js';
import User from '../models/User.js';
export const createDonation = async (req, res) => {
  try {
    const {
      foodName,
      category,
      quantity,
      unit,
      preparedAt,
      storageCondition,
      allergens,
      allergenStatus,
      pickupDeadline,
      description,
      location
    } = req.body;

    // Check required fields
    if (
      !foodName ||
      !category ||
      !quantity ||
      !unit ||
      !preparedAt ||
      !storageCondition ||
      !allergenStatus ||
      !pickupDeadline ||
      !location
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required donation details'
      });
    }

    // Validate dates
    const preparationDate = new Date(preparedAt);
    const deadline = new Date(pickupDeadline);

    if (
      Number.isNaN(preparationDate.getTime()) ||
      Number.isNaN(deadline.getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid dates'
      });
    }

    if (deadline <= new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Pickup deadline must be in the future'
      });
    }

    if (preparationDate > deadline) {
      return res.status(400).json({
        success: false,
        message: 'Preparation time cannot be after the pickup deadline'
      });
    }

    // Create donation
    const donation = await Donation.create({
      foodName,
      category,
      quantity,
      unit,
      preparedAt: preparationDate,
      storageCondition,
      allergens,
      allergenStatus,
      pickupDeadline: deadline,
      description,
      location,
      donor: req.user.userId
    });

    return res.status(201).json({
      success: true,
      message: 'Food donation created successfully',
      donation
    });

  } catch (error) {
    console.error('Create donation error:', error);

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Server error while creating donation'
    });
  }
};

export const getAvailableDonations = async (req, res) => {
  try {
    const donations = await Donation.find({
      status: 'available',
      pickupDeadline: { $gt: new Date() }
    })
      .populate('donor', 'name')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: donations.length,
      donations
    });

  } catch (error) {
    console.error('Get donations error:', error);

    return res.status(500).json({
      success: false,
      message: 'Server error while fetching donations'
    });
  }
};

export const claimDonation = async (req, res) => {
  try {
    const { id } = req.params;

    const donation = await Donation.findOneAndUpdate(
      {
        _id: id,
        status: 'available',
        pickupDeadline: { $gt: new Date() }
      },
      {
        $set: {
          status: 'claimed',
          claimedBy: req.user.userId
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!donation) {
      return res.status(409).json({
        success: false,
        message: 'Donation is no longer available or its pickup deadline has passed'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Donation claimed successfully',
      donation
    });

  } catch (error) {
    console.error('Claim donation error:', error);

    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid donation ID'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Server error while claiming donation'
    });
  }
};

export const assignVolunteer = async (req, res) => {
  try {
    const { id } = req.params;
    const { volunteerId } = req.body;

    if (!volunteerId) {
      return res.status(400).json({
        success: false,
        message: 'Volunteer ID is required'
      });
    }

    // Check whether the volunteer exists
    const volunteer = await User.findOne({
      _id: volunteerId,
      role: 'volunteer'
    });

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: 'Volunteer not found'
      });
    }

    // Assign volunteer only to a donation claimed by this NGO
    const donation = await Donation.findOneAndUpdate(
      {
        _id: id,
        status: 'claimed',
        claimedBy: req.user.userId
      },
      {
        $set: {
          volunteer: volunteerId,
          status: 'assigned'
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!donation) {
      return res.status(409).json({
        success: false,
        message: 'Donation cannot be assigned. Check its status and NGO ownership.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Volunteer assigned successfully',
      donation
    });

  } catch (error) {
    console.error('Assign volunteer error:', error);

    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid donation or volunteer ID'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Server error while assigning volunteer'
    });
  }
};
// Get donations assigned to the logged-in volunteer
export const getAssignedDonations = async (req, res) => {
  try {
    const donations = await Donation.find({
      volunteer: req.user.userId,
      status: 'assigned'
    })
      .populate('donor', 'name')
      .populate('claimedBy', 'name')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: donations.length,
      donations
    });

  } catch (error) {
    console.error('Get assigned donations error:', error);

    return res.status(500).json({
      success: false,
      message: 'Server error while fetching assigned donations'
    });
  }
};
// Update donation status by assigned volunteer
export const updateDonationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedTransitions = {
      assigned: 'picked_up',
      picked_up: 'delivered'
    };

    if (!['picked_up', 'delivered'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status update'
      });
    }

    const currentStatus = status === 'picked_up'
      ? 'assigned'
      : 'picked_up';

    const donation = await Donation.findOneAndUpdate(
      {
        _id: id,
        volunteer: req.user.userId,
        status: currentStatus
      },
      {
        $set: { status }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!donation) {
      return res.status(409).json({
        success: false,
        message: 'Donation cannot be updated. Check assignment and current status.'
      });
    }

    return res.status(200).json({
      success: true,
      message: `Donation status updated to ${status}`,
      donation
    });

  } catch (error) {
    console.error('Update donation status error:', error);

    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid donation ID'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Server error while updating donation status'
    });
  }
};
// Get donations created by the logged-in donor
export const getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({
      donor: req.user.userId
    })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: donations.length,
      donations
    });

  } catch (error) {
    console.error('Get my donations error:', error);

    return res.status(500).json({
      success: false,
      message: 'Server error while fetching your donations'
    });
  }
};
// Get donations claimed by the logged-in NGO
export const getMyClaims = async (req, res) => {
  try {
    const donations = await Donation.find({
      claimedBy: req.user.userId
    })
      .populate('donor', 'name')
      .populate('volunteer', 'name')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: donations.length,
      donations
    });

  } catch (error) {
    console.error('Get NGO claims error:', error);

    return res.status(500).json({
      success: false,
      message: 'Server error while fetching claimed donations'
    });
  }
};
// Get dashboard statistics for admin
export const getDonationStats = async (req, res) => {
  try {
    const [
      totalDonations,
      availableDonations,
      claimedDonations,
      assignedDonations,
      pickedUpDonations,
      deliveredDonations,
      cancelledDonations
    ] = await Promise.all([
      Donation.countDocuments(),
      Donation.countDocuments({ status: 'available' }),
      Donation.countDocuments({ status: 'claimed' }),
      Donation.countDocuments({ status: 'assigned' }),
      Donation.countDocuments({ status: 'picked_up' }),
      Donation.countDocuments({ status: 'delivered' }),
      Donation.countDocuments({ status: 'cancelled' })
    ]);

    return res.status(200).json({
      success: true,
      statistics: {
        totalDonations,
        availableDonations,
        claimedDonations,
        assignedDonations,
        pickedUpDonations,
        deliveredDonations,
        cancelledDonations
      }
    });

  } catch (error) {
    console.error('Dashboard statistics error:', error);

    return res.status(500).json({
      success: false,
      message: 'Server error while fetching dashboard statistics'
    });
  }
};
// Cancel a donation created by the logged-in donor
export const cancelDonation = async (req, res) => {
  try {
    const { id } = req.params;

    const donation = await Donation.findOneAndUpdate(
      {
        _id: id,
        donor: req.user.userId,
        status: 'available'
      },
      {
        $set: {
          status: 'cancelled'
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!donation) {
      return res.status(409).json({
        success: false,
        message: 'Donation cannot be cancelled. It may not belong to you or is no longer available.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Donation cancelled successfully',
      donation
    });

  } catch (error) {
    console.error('Cancel donation error:', error);

    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid donation ID'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Server error while cancelling donation'
    });
  }
};