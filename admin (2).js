/**
 * models/Patent.js — Patent/Invention Schema
 */
const mongoose = require('mongoose');

const PatentSchema = new mongoose.Schema({
  // Inventor
  inventor:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  coInventors:    [{ name: String, institution: String }],

  // Patent details
  title:          { type: String, required: true, trim: true, maxlength: 300 },
  abstract:       { type: String, required: true, maxlength: 5000 },
  claimsSummary:  { type: String, maxlength: 3000 },
  inventorNames:  [{ type: String }],
  patentType:     { type: String, enum: ['utility','design','plant','provisional','pct'], default: 'utility' },
  applicationNumber: { type: String, trim: true },
  filingDate:     { type: Date },
  publicationDate: { type: Date },
  grantDate:      { type: Date },
  technologyField: { type: String },

  // Category
  category: {
    type: String,
    enum: ['aerospace','ai','robotics','electronics','mechanical','medical_devices','green_energy','agriculture','software','other'],
    required: true
  },

  // Status
  status: {
    type: String,
    enum: ['draft','submitted','verification','published','granted','rejected'],
    default: 'draft'
  },
  reviewNotes:    String,
  reviewedBy:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  publishedAt:    Date,

  // Files & media
  supportingFiles: [{
    url:      String,
    filename: String,
    type:     String
  }],
  images: [{ type: String }],

  // Social metrics (real — starts at 0)
  views:  { type: Number, default: 0 },
  likes:  [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  saves:  [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

  hashtags:   [{ type: String }],
  isFeatured: { type: Boolean, default: false },
  isActive:   { type: Boolean, default: true },
  reportCount: { type: Number, default: 0 }
}, { timestamps: true });

PatentSchema.index({ title: 'text', abstract: 'text' });
PatentSchema.index({ category: 1, status: 1 });
PatentSchema.index({ inventor: 1, createdAt: -1 });

module.exports = mongoose.model('Patent', PatentSchema);
