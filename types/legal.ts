// One titled paragraph of a legal document.
export interface LegalSection {
  title: string
  content: string
}

// Everything the LegalDocument component needs to render a legal page.
export interface LegalDocumentContent {
  title: string
  intro: string
  sections: LegalSection[]
  closing: string
}
