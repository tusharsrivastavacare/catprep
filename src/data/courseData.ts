
export interface Topic {
  id: string;
  title: string;
  videoUrl: string;
  pdfUrl: string;
}

export interface Subsection {
  id: string;
  title: string;
  topics: Topic[];
}

export interface Section {
  id: string;
  title: string;
  subsections: Subsection[];
}

// This is sample data - replace with your actual content
export const courseData: Section[] = [
  {
    id: "varc",
    title: "VARC",
    subsections: [
      {
        id: "va",
        title: "VA (Verbal Ability)",
        topics: [
          {
            id: "va-vocab-intro",
            title: "Vocabulary Introduction",
            videoUrl: "https://example.com/videos/va-vocab-intro",
            pdfUrl: "https://example.com/pdfs/va-vocab-intro.pdf"
          },
          {
            id: "va-fill-blanks",
            title: "Fill in the Blanks",
            videoUrl: "https://example.com/videos/va-fill-blanks",
            pdfUrl: "https://example.com/pdfs/va-fill-blanks.pdf"
          },
          {
            id: "va-para-jumbles",
            title: "Para Jumbles",
            videoUrl: "https://example.com/videos/va-para-jumbles",
            pdfUrl: "https://example.com/pdfs/va-para-jumbles.pdf"
          }
        ]
      },
      {
        id: "rc",
        title: "RC (Reading Comprehension)",
        topics: [
          {
            id: "rc-strategy",
            title: "RC Strategy",
            videoUrl: "https://example.com/videos/rc-strategy",
            pdfUrl: "https://example.com/pdfs/rc-strategy.pdf"
          },
          {
            id: "rc-inference",
            title: "Inferences and Conclusions",
            videoUrl: "https://example.com/videos/rc-inference",
            pdfUrl: "https://example.com/pdfs/rc-inference.pdf"
          }
        ]
      }
    ]
  },
  {
    id: "dilr",
    title: "DILR",
    subsections: [
      {
        id: "di",
        title: "DI (Data Interpretation)",
        topics: [
          {
            id: "di-charts",
            title: "Charts and Graphs",
            videoUrl: "https://example.com/videos/di-charts",
            pdfUrl: "https://example.com/pdfs/di-charts.pdf"
          },
          {
            id: "di-tables",
            title: "Tables and Caselets",
            videoUrl: "https://example.com/videos/di-tables",
            pdfUrl: "https://example.com/pdfs/di-tables.pdf"
          }
        ]
      },
      {
        id: "lr",
        title: "LR (Logical Reasoning)",
        topics: [
          {
            id: "lr-arrangements",
            title: "Seating Arrangements",
            videoUrl: "https://example.com/videos/lr-arrangements",
            pdfUrl: "https://example.com/pdfs/lr-arrangements.pdf"
          },
          {
            id: "lr-syllogisms",
            title: "Syllogisms",
            videoUrl: "https://example.com/videos/lr-syllogisms",
            pdfUrl: "https://example.com/pdfs/lr-syllogisms.pdf"
          }
        ]
      }
    ]
  },
  {
    id: "quants",
    title: "Quants",
    subsections: [
      {
        id: "arithmetic",
        title: "Arithmetic",
        topics: [
          {
            id: "arithmetic-percentages",
            title: "Percentages",
            videoUrl: "https://example.com/videos/arithmetic-percentages",
            pdfUrl: "https://example.com/pdfs/arithmetic-percentages.pdf"
          },
          {
            id: "arithmetic-profit-loss",
            title: "Profit and Loss",
            videoUrl: "https://example.com/videos/arithmetic-profit-loss",
            pdfUrl: "https://example.com/pdfs/arithmetic-profit-loss.pdf"
          }
        ]
      },
      {
        id: "algebra",
        title: "Algebra",
        topics: [
          {
            id: "algebra-equations",
            title: "Linear Equations",
            videoUrl: "https://example.com/videos/algebra-equations",
            pdfUrl: "https://example.com/pdfs/algebra-equations.pdf"
          },
          {
            id: "algebra-quadratic",
            title: "Quadratic Equations",
            videoUrl: "https://example.com/videos/algebra-quadratic",
            pdfUrl: "https://example.com/pdfs/algebra-quadratic.pdf"
          }
        ]
      },
      {
        id: "geometry",
        title: "Geometry",
        topics: [
          {
            id: "geometry-triangles",
            title: "Triangles",
            videoUrl: "https://example.com/videos/geometry-triangles",
            pdfUrl: "https://example.com/pdfs/geometry-triangles.pdf"
          },
          {
            id: "geometry-circles",
            title: "Circles",
            videoUrl: "https://example.com/videos/geometry-circles",
            pdfUrl: "https://example.com/pdfs/geometry-circles.pdf"
          }
        ]
      },
      {
        id: "modern-maths",
        title: "Modern Maths",
        topics: [
          {
            id: "modern-probability",
            title: "Probability",
            videoUrl: "https://example.com/videos/modern-probability",
            pdfUrl: "https://example.com/pdfs/modern-probability.pdf"
          },
          {
            id: "modern-permutation",
            title: "Permutation and Combination",
            videoUrl: "https://example.com/videos/modern-permutation",
            pdfUrl: "https://example.com/pdfs/modern-permutation.pdf"
          }
        ]
      },
      {
        id: "number-system",
        title: "Number System",
        topics: [
          {
            id: "number-divisibility",
            title: "Divisibility Rules",
            videoUrl: "https://example.com/videos/number-divisibility",
            pdfUrl: "https://example.com/pdfs/number-divisibility.pdf"
          },
          {
            id: "number-factors",
            title: "Factors and Multiples",
            videoUrl: "https://example.com/videos/number-factors",
            pdfUrl: "https://example.com/pdfs/number-factors.pdf"
          }
        ]
      }
    ]
  }
];
