// LIMINAL 18:17 — advance reader copy (ARC) page content.
//
// To ship a new build: drop the new PDF in apps/web/public/arc/, then update
// `file`, `build`, `sizeLabel` and `pdfPages` here. Contents page numbers are
// the PRINTED numbers; `pdfOffset` converts them to PDF page numbers for the
// deep links (printed page 1 is PDF page 5, so the offset is 4).
import { links } from '@/data/siteContent.js';

export const arc = {
  path: '/books/liminal-18-17/arc',
  bookPath: '/books/liminal-18-17',

  file: '/arc/liminal-18-17-arc-2026-11-29.pdf',
  build: '29 November 2026',
  pdfPages: 292,
  sizeLabel: '763 KB',
  pdfOffset: 4,

  // Set when known. Anything null is not rendered.
  embargoDate: null, // e.g. '12 January 2027' — no reviews or excerpts before this date
  reviewDeadline: null,

  feedbackEmail: links.pressEmail,

  // Review destinations. Add { label, url } entries as the pages go live.
  // The "Post a review" section only appears when this list is non-empty.
  reviewLinks: [],

  // Printed page numbers, from the ARC's own contents page.
  contents: [
    {
      numeral: '0',
      title: '',
      page: 1,
      parts: [
        { title: 'Inventory', page: 2 },
        { title: 'Reed Street', page: 8 },
        { title: 'Spreadsheet', page: 20 },
        { title: 'Interlude · Charlotte Avenue', page: 29 },
        { title: 'Minneapolis', page: 34 },
      ],
    },
    { numeral: 'I', title: 'Rainbow Code', page: 46 },
    { numeral: 'II', title: 'Crack and Roar', page: 55 },
    { numeral: 'III', title: 'Pavement Awake', page: 62 },
    { numeral: 'IV', title: 'Row 14', page: 65 },
    { numeral: 'V', title: 'Wrong Turn', page: 67 },
    { numeral: '', title: 'Interlude A — Qliphothic Scribbles', page: 73 },
    { numeral: 'VI', title: 'Calibration Error', page: 77 },
    { numeral: 'VII', title: 'Footprints', page: 83 },
    { numeral: 'VIII', title: 'Echo Cancellation', page: 90 },
    { numeral: 'IX', title: 'Unsent', page: 98 },
    { numeral: 'X', title: 'Field Test', page: 104 },
    { numeral: 'XI', title: 'Ordinance', page: 116 },
    { numeral: 'XII', title: 'Open Circuit', page: 132 },
    { numeral: 'XIII', title: 'Multipurpose Room', page: 143 },
    { numeral: 'XIV', title: 'Receipts', page: 154 },
    { numeral: 'XV', title: 'Bridge Noise', page: 168 },
    { numeral: 'XVI', title: 'Parallel Rooms', page: 183 },
    { numeral: '', title: 'Interlude — Tree of Life after 18:17', page: 200 },
    { numeral: 'XVII', title: 'Four Stitches', page: 202 },
    { numeral: 'XVIII', title: 'Floor Plan', page: 222 },
    { numeral: 'XIX', title: 'Field', page: 234 },
    { numeral: 'XX', title: 'Manual Time', page: 248 },
  ],

  // How the three channels are set on the page (observed in the ARC typesetting).
  channelSetting: [
    { letter: 'J', name: 'Jack', setting: 'flush left' },
    { letter: 'O', name: 'Oren', setting: 'centered' },
    { letter: 'D', name: 'Damon', setting: 'flush right' },
  ],
};
