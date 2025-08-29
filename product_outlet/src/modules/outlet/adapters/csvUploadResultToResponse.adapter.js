// src/modules/outlet/adapters/csvUploadResultToResponse.adapter.js

export default function csvUploadResultToResponse(uploadStats) {
  return {
    totalRecords: uploadStats.total,
    successful: uploadStats.successful,
    failed: uploadStats.failed,
    errors: uploadStats.errors || []
  }
}
