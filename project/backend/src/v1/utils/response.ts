import { Document } from "mongoose";

/**
 * Normalize MongoDB document to plain object with id instead of _id
 */
export function normalizeDocument(doc: any): any {
  if (!doc) return doc;
  
  if (Array.isArray(doc)) {
    return doc.map(normalizeDocument);
  }

  if (doc.toObject) {
    doc = doc.toObject();
  }

  if (doc._id) {
    doc.id = doc._id.toString();
    delete doc._id;
  }

  // Normalize nested ObjectIds
  Object.keys(doc).forEach((key) => {
    if (doc[key] && typeof doc[key] === "object") {
      if (doc[key]._id) {
        doc[key] = normalizeDocument(doc[key]);
      } else if (Array.isArray(doc[key])) {
        doc[key] = doc[key].map((item: any) => 
          item && typeof item === "object" && item._id ? normalizeDocument(item) : item
        );
      }
    }
  });

  return doc;
}

