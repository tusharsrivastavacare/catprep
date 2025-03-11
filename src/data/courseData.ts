export interface Topic {
  id: string;
  title: string;
  videoUrl: string | null;
  questionPdfUrl: string | null;
  solutionPdfUrl: string | null;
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
            title: "Vocab Intro",
            videoUrl: "https://photos.app.goo.gl/6Y2hZPyyaKrejN7z9",
            questionPdfUrl: "https://drive.google.com/file/d/1eVU7KHEIhVFlzdFu4JWPPkJ_OJu0u-ev/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1An4dFz8IlAr17SOGnVmejJLarqHkSDx0/view?usp=drive_link"
          },
          {
            id: "va-fill-blanks",
            title: "Fill in the blanks",
            videoUrl: "https://photos.app.goo.gl/cgwahELiYwYDUV5y8",
            questionPdfUrl: "https://drive.google.com/file/d/1zGyFGvjUD7V_Uajp5DCDe7e9Wm2La4PY/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/14zFH-xLaf5bDiPS4cMJuZHdcNYTuj5Su/view?usp=drive_link"
          },
          {
            id: "va-para-jumbles",
            title: "Para jumbles",
            videoUrl: "https://photos.app.goo.gl/euHeoiHLFJX3F7yj8",
            questionPdfUrl: "https://drive.google.com/file/d/1gOHarDSwcqDxDIZLrWjQ_aTPcd06LlW4/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1m3hX8UL5enaDV4-LJ0LSv2eNwtM7uT_f/view?usp=drive_link"
          },
          {
            id: "va-out-of-context",
            title: "Out of context, Odd one out",
            videoUrl: "https://photos.app.goo.gl/m5kr862HjUTcQZa39",
            questionPdfUrl: "https://drive.google.com/file/d/192f1Ilzt7D1R08PRf0Ey7wPDcYbXUiNc/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1SIBL314ZCnY6IY8QAA9E1jQYMTEQTQbP/view?usp=drive_link"
          },
          {
            id: "va-inferences-part1",
            title: "Inferences and conclusion part 1",
            videoUrl: "https://photos.app.goo.gl/fjMAdkB8QhgBWesh6",
            questionPdfUrl: "https://drive.google.com/file/d/11jzvY9S1NJEvxHN5SL3zNeZy4jdXxJkG/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1ZE-u9s_93Dlkyw5ltFaZT6h1h9Q_NsJE/view?usp=drive_link"
          },
          {
            id: "va-inferences-part2",
            title: "Inferences and conclusion part 2",
            videoUrl: "https://photos.app.goo.gl/j3HTnbestFRq3dRL6",
            questionPdfUrl: "https://drive.google.com/file/d/1HWGDzRTC-VTDPFaXq3pJk8fSPdlnR29r/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1w1icgi70BOqCeeUWX6aikh8tZbl2HD6g/view?usp=drive_link"
          }
        ]
      },
      {
        id: "rc",
        title: "RC (Reading Comprehension)",
        topics: [
          {
            id: "rc-article-intro",
            title: "Article Introduction",
            videoUrl: "https://photos.app.goo.gl/W1ixrUUz1vWiR2x79",
            questionPdfUrl: "https://drive.google.com/file/d/14WhV2Smeuu5blVe2MbcXrr9nATWxCV7s/view?usp=drive_link",
            solutionPdfUrl: null
          },
          {
            id: "rc-central-idea",
            title: "Central Idea and theme",
            videoUrl: "https://photos.app.goo.gl/coP8i9E7PPzhez356",
            questionPdfUrl: "https://drive.google.com/file/d/14chEJeKdYBmnLM-UPJ8NhnOFo7_9cM0V/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/17BkvW5VRoYsVmSUKNd3Oi_EirnQ62CRu/view?usp=drive_link"
          },
          {
            id: "rc-para-summary",
            title: "Para Summary",
            videoUrl: "https://photos.app.goo.gl/646go4vQr5piwS1HA",
            questionPdfUrl: "https://drive.google.com/file/d/1_DcOwwwFvDp1UnO7dXPM0-jVXoIRoOwV/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1hSGAvQKPFZUBLpdzm2mEvw_KIvKVcObr/view?usp=drive_link"
          },
          {
            id: "rc-critical-reasoning-1",
            title: "Critical Reasoning part 1",
            videoUrl: "https://photos.app.goo.gl/67tyJ2DPtvZPNVbR7",
            questionPdfUrl: "https://drive.google.com/file/d/1TdTHJLIZ2MEBHKCOTZUFYiFXfundLqln/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1KP2XLuoB6RMLxFYAYQqYn-7Z8JuutEfx/view?usp=drive_link"
          },
          {
            id: "rc-critical-reasoning-2",
            title: "Critical Reasoning part 2",
            videoUrl: "https://photos.app.goo.gl/sSL1iUJ6kkX31eBGA",
            questionPdfUrl: "https://drive.google.com/file/d/1TdTHJLIZ2MEBHKCOTZUFYiFXfundLqln/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1KP2XLuoB6RMLxFYAYQqYn-7Z8JuutEfx/view?usp=drive_link"
          },
          {
            id: "rc-facts-inferences",
            title: "Facts and Inferences",
            videoUrl: "https://photos.app.goo.gl/7AR46aWPztjjEfru5",
            questionPdfUrl: "https://drive.google.com/file/d/102ziGlkFWz2Lk3R_x3mwe_WfcksMPMFL/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1iRArqsJ-dYRSqH38mQfPDPJmVSYrBehU/view?usp=drive_link"
          },
          {
            id: "rc-overall",
            title: "RC Overall",
            videoUrl: "https://photos.app.goo.gl/anLyJ31sgbmYY3Qf8",
            questionPdfUrl: null,
            solutionPdfUrl: null
          },
          {
            id: "rc-advanced",
            title: "RC Advanced",
            videoUrl: "https://photos.app.goo.gl/nBFdkMPYuJNWcsef9",
            questionPdfUrl: null,
            solutionPdfUrl: null
          },
          {
            id: "rc-theme-completion",
            title: "Theme Completion",
            videoUrl: "https://photos.app.goo.gl/nBFdkMPYuJNWcsef9",
            questionPdfUrl: null,
            solutionPdfUrl: null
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
            id: "di-tabular-form",
            title: "Tabular Form",
            videoUrl: "https://photos.app.goo.gl/DGZ1Vwz8RwttzMci6",
            questionPdfUrl: "https://drive.google.com/file/d/1pg21KqFR5cb-gHlxubzNcJikbaIzyHCN/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1eoTa3eFwHL-raC9z3U6Kxu6zSazGJRpK/view?usp=drive_link"
          },
          {
            id: "di-line-graphs",
            title: "Line Graphs",
            videoUrl: "https://photos.app.goo.gl/nrnJKxyVN31vZ7ox9",
            questionPdfUrl: "https://drive.google.com/file/d/14Nbx_kKnTTnN2y0lXZJ53zarSm-HcFil/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1FpbzjAGQ8nrfTxrkf8aeqGLL5tERGul-/view?usp=drive_link"
          },
          {
            id: "di-bar-charts",
            title: "Bar Charts",
            videoUrl: "https://photos.app.goo.gl/3JiBKdn4uKhhHuZ68",
            questionPdfUrl: "https://drive.google.com/file/d/1vdHZgD10srslMX5EBSBmdmdHJhdvhkZR/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1qNwvQcDv7vzgywZK6U9-LGw8Crve9wpE/view?usp=drive_link"
          },
          {
            id: "di-pie-charts",
            title: "Pie charts and Network diagram",
            videoUrl: "https://photos.app.goo.gl/T1HctZp4NS8vh8Y37",
            questionPdfUrl: "https://drive.google.com/file/d/1qbb4Nn4fIKVAEiA4ssE8dlzNbbb_aBcK/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1TvAxXDzgzZ988L5brhjltmNK3dV4Ve4B/view?usp=drive_link"
          }
        ]
      },
      {
        id: "lr",
        title: "LR (Logical Reasoning)",
        topics: [
          {
            id: "lr-arrangements",
            title: "Arrangements",
            videoUrl: "https://photos.app.goo.gl/NNrG734EyKK3Mno39",
            questionPdfUrl: "https://drive.google.com/file/d/1y-mWnZdzeg739DlSG2rjGxZGpGJohcbX/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1-KQJlDZQta3L9XLbGXhmYHJmVgKSrAjc/view?usp=drive_link"
          },
          {
            id: "lr-distributions",
            title: "Distributions",
            videoUrl: "https://photos.app.goo.gl/FuSmJZdgRveAxXHfA",
            questionPdfUrl: "https://drive.google.com/file/d/1YtrDbLQAqU2Ox4d1V_AV94TpOkAD1tAK/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1KuMeZGrIoT-dbuNpJ1iBUTjQoYHvjVTP/view?usp=drive_link"
          },
          {
            id: "lr-venn-misc-1",
            title: "Venn diagram and Misc. Part 1",
            videoUrl: "https://photos.app.goo.gl/yttNEGNa1cVFr5wo9",
            questionPdfUrl: "https://drive.google.com/file/d/1U4TtDQR8_v3hMn5YOHne56ThsnvZ8jk0/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1l9HcYUIKuwpJ560wdInCO9kD3TkCJ135/view?usp=drive_link"
          },
          {
            id: "lr-venn-misc-2",
            title: "Venn diagram and Misc. Part 2",
            videoUrl: "https://photos.app.goo.gl/33wmau4XPHQmkGpp9",
            questionPdfUrl: "https://drive.google.com/file/d/1MaCApIi0JIyKKmYAJuzmwUJdvqr8oysH/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1Sj0cRkqUCg1X5P9kjEPB0vRN-wDz4tXS/view?usp=drive_link"
          },
          {
            id: "lr-venn-remaining",
            title: "Remaining of Venn diagrams",
            videoUrl: "https://photos.app.goo.gl/rW9YhzaMzFLzdZTb6",
            questionPdfUrl: null,
            solutionPdfUrl: null
          },
          {
            id: "lr-games-tournaments-1",
            title: "Games and tournaments Part 1",
            videoUrl: "https://photos.app.goo.gl/LTLQ4oxF2U6T5Qpt6",
            questionPdfUrl: "https://drive.google.com/file/d/16hpv6duvyJcZsZdDzyppNXy2-q635p-h/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1fat45WQp1GtCJlWgRcj33UBeiXtwhBry/view?usp=drive_link"
          },
          {
            id: "lr-games-tournaments-2",
            title: "Games and tournaments Part 2",
            videoUrl: "https://photos.app.goo.gl/8225YfpWL664P7Kc9",
            questionPdfUrl: "https://drive.google.com/file/d/1B8VE_1E-_MLsapUWoRtt0xrB-hU4sOOR/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1990JEl12XUDAq0a82xq8j74-L9SV9qyX/view?usp=drive_link"
          },
          {
            id: "lr-conditional-binary",
            title: "Conditional Statements and Binary Logic",
            videoUrl: "https://photos.app.goo.gl/LFnDMS4k8TiR39Kj7",
            questionPdfUrl: "https://drive.google.com/file/d/1DQtXazPw3S6ulnvyG9DH0_fN_7jgY-rB/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1kOJFVh0PiFJoF7qhwBYirKzYAm4J-gtL/view?usp=drive_link"
          },
          {
            id: "lr-data-sufficiency",
            title: "Data Sufficiency",
            videoUrl: "https://photos.app.goo.gl/3vRZzdnadJZhm33w8",
            questionPdfUrl: "https://drive.google.com/file/d/1jKJFLqkWvWaQXlAV31LdZ2OCjNEvOlu4/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1YrUVK5jk-WP1j2QtOa5FnrRUKup-9KHM/view?usp=drive_link"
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
            id: "arithmetic-percentage-profit",
            title: "Percentage, Profit & Loss",
            videoUrl: "https://photos.app.goo.gl/P7qFuaQqgQ78swor9",
            questionPdfUrl: "https://drive.google.com/file/d/1u33vLLSWYcdMEJdNZccuoW81YZdfjfT4/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1phbcrRNdVn1gbrYqKQCeA4inJ42srfN-/view?usp=drive_link"
          },
          {
            id: "arithmetic-ratio-proportion",
            title: "Ratio Proportion, Partnership, variation",
            videoUrl: "https://photos.app.goo.gl/n9GpcgxpwJg4YQEQA",
            questionPdfUrl: "https://drive.google.com/file/d/1RCDcXT30sMmbl_r93M23bpo-F2AmneEV/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1HKmPsdwzj9pAvlCP7Lzd2r-HnfagPBxt/view?usp=drive_link"
          },
          {
            id: "arithmetic-si-ci",
            title: "SI-CI, Averages, Mixtures & Alligation",
            videoUrl: "https://photos.app.goo.gl/XDuaqQyZKr1ipk9P8",
            questionPdfUrl: "https://drive.google.com/file/d/1NLwaIH7POaX9rRmuoTesMCh51xLbXhnd/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1ocZnowjLIh6XpA3DXQ8pkA1yzyvBHN34/view?usp=drive_link"
          },
          {
            id: "arithmetic-time-work",
            title: "Time & Work, Pipes & Cisterns",
            videoUrl: "https://photos.app.goo.gl/sGDHwpg6qSJPCVGWA",
            questionPdfUrl: "https://drive.google.com/file/d/1gpsaUVgNGBZuSGojr-rLAoFdrPlc5mg6/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/11cJVJSO3jsSiuGeAFRicKwjBimpMPdKg/view?usp=drive_link"
          },
          {
            id: "arithmetic-time-speed",
            title: "Time Speed Distance",
            videoUrl: "https://photos.app.goo.gl/A7R2jAcX8hzNpuSF8",
            questionPdfUrl: "https://drive.google.com/file/d/1Bf6ybMV9JyZR-5KSWdWIMWL1B_L4mpig/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1UdgYQLeiylWGPfXGy5P7Vm9EIWbkEtlH/view?usp=drive_link"
          },
          {
            id: "arithmetic-time-speed-adv",
            title: "Time Speed Distance ADVANCE",
            videoUrl: "https://photos.app.goo.gl/KBjZbgxTbmbbVNXL7",
            questionPdfUrl: "https://drive.google.com/file/d/1tYmMKEfxqfPcNcrj2q3hYEg-48kH67dn/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1a678WwJa2mlvBTsvQEjjj_FQDunyB2Lm/view?usp=drive_link"
          },
          {
            id: "arithmetic-remaining-1",
            title: "Remaining of Arithmetic part 1",
            videoUrl: "https://photos.app.goo.gl/wyKAjks6GqSJ3CbY6",
            questionPdfUrl: null,
            solutionPdfUrl: null
          },
          {
            id: "arithmetic-remaining-2",
            title: "Remaining of Arithmetic part 2",
            videoUrl: "https://photos.app.goo.gl/EukxN6kgWKzLdRK36",
            questionPdfUrl: null,
            solutionPdfUrl: null
          }
        ]
      },
      {
        id: "geometry",
        title: "Geometry",
        topics: [
          {
            id: "geometry-triangles-1",
            title: "Triangles Part 1",
            videoUrl: "https://photos.app.goo.gl/Jemh9uvhziduoHQN6",
            questionPdfUrl: "https://drive.google.com/file/d/1qJdKLgpuLxpjbCg0x5PUMkw1mKIm0QXX/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1antq5AaAzi_kuOTy_tjLzKvZPEXuzfkd/view?usp=drive_link"
          },
          {
            id: "geometry-triangles-2",
            title: "Triangles Part 2, Quadrilaterals",
            videoUrl: "https://photos.app.goo.gl/ChEGdCiou72P7USZA",
            questionPdfUrl: "https://drive.google.com/file/d/1xVreG0mZGqozc69twFb9qfrM_Y29kE-d/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1aKEFI6cN_wDQSfPUO-rzA9ejVMNWS1-R/view?usp=drive_link"
          },
          {
            id: "geometry-mensuration",
            title: "Mensuration",
            videoUrl: "https://photos.app.goo.gl/dEfpkRTD93JX7M988",
            questionPdfUrl: "https://drive.google.com/file/d/1etJAd9zXYHN7CERKeXyoqGTbveQQ4zfM/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1Gv4cCICOUdDUxwhVQvCpzO1mrNFTQ1cR/view?usp=drive_link"
          },
          {
            id: "geometry-polygons",
            title: "Polygons and Circles",
            videoUrl: "https://photos.app.goo.gl/18HmpzFghdVqP3ybA",
            questionPdfUrl: "https://drive.google.com/file/d/1yNH9m6gBkazzLeAAmrHNVe2K8Z4nSJZ-/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1TppMEEiJKsPviBK_C7urMqwAqhxTnzMF/view?usp=drive_link"
          }
        ]
      },
      {
        id: "algebra",
        title: "Algebra",
        topics: [
          {
            id: "algebra-polynomial",
            title: "Polynomial, Algebraic Formulas, Linear & Quadratic",
            videoUrl: "https://photos.app.goo.gl/HfcF8z9sfj92EohW8",
            questionPdfUrl: "https://drive.google.com/file/d/1rnmjS_R_EG31JADsP_oFgxqP73N75q7Y/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/13B7fvRc7fBbABHjK3UyrHnW-JTTAEFcl/view?usp=drive_link"
          },
          {
            id: "algebra-progressions",
            title: "Progressions and Logarithms",
            videoUrl: "https://photos.app.goo.gl/hs2TU8eNF8NN7cYN6",
            questionPdfUrl: "https://drive.google.com/file/d/1PJ6A9iLyEdQvu8U4N_EQF7if5FXMDo2D/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/16aKm3dJ6DYSRicq5g1lxGSI6Ht0C-3RO/view?usp=drive_link"
          },
          {
            id: "algebra-inequalities-1",
            title: "Inequalities, Maxima & Minima, Mod part 1",
            videoUrl: "https://photos.app.goo.gl/xrrzUVS1K55VZxsT9",
            questionPdfUrl: "https://drive.google.com/file/d/1EBFbsEVgN1zOeKC3ZuWXj_6gT6yP2QJI/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1dk_fvJ9bQIeOeqdnr0FNnGXT4IUYX8jZ/view?usp=drive_link"
          },
          {
            id: "algebra-inequalities-2",
            title: "Inequalities, Maxima & Minima, Mod part 2",
            videoUrl: "https://photos.app.goo.gl/EP5iGbMiugXc8EhM7",
            questionPdfUrl: "https://drive.google.com/file/d/1EBFbsEVgN1zOeKC3ZuWXj_6gT6yP2QJI/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1dk_fvJ9bQIeOeqdnr0FNnGXT4IUYX8jZ/view?usp=drive_link"
          },
          {
            id: "algebra-functions",
            title: "Functions",
            videoUrl: "https://photos.app.goo.gl/PvqxNY1CAb14dUhEA",
            questionPdfUrl: "https://drive.google.com/file/d/15sa-ZXUXZPVARTS1RB9MJtMHRyIn8Lvo/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1tj62yK2Vc0eYX4r409hzq16BAkSTQ9Cg/view?usp=drive_link"
          }
        ]
      },
      {
        id: "modern-maths",
        title: "Modern Maths",
        topics: [
          {
            id: "modern-permutation-1",
            title: "Permutation & Combination part 1",
            videoUrl: "https://photos.app.goo.gl/RU8ApwNY4aZauKpCA",
            questionPdfUrl: "https://drive.google.com/file/d/1KdAm-nlXalL9sRAEPFjr0XqhI4H2Rvz1/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1b6GQqQTnk8Dgi2L0HEeEu8sZD9vUGpgc/view?usp=drive_link"
          },
          {
            id: "modern-permutation-2",
            title: "Permutation & Combination part 2",
            videoUrl: null,
            questionPdfUrl: "https://drive.google.com/file/d/1Uxn16m5bDorA7mp4wmIQ8AzKVgEN9iS8/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1g00J_MfBYInIyAEU7ubxDMRxF6B3M828/view?usp=drive_link"
          },
          {
            id: "modern-probability",
            title: "Probability",
            videoUrl: null,
            questionPdfUrl: "https://drive.google.com/file/d/1Uxn16m5bDorA7mp4wmIQ8AzKVgEN9iS8/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1g00J_MfBYInIyAEU7ubxDMRxF6B3M828/view?usp=drive_link"
          },
          {
            id: "modern-probability-pnc",
            title: "Remaining of Probability and PnC",
            videoUrl: "https://photos.app.goo.gl/k7MybiqQvUzW7i5d9",
            questionPdfUrl: null,
            solutionPdfUrl: null
          }
        ]
      },
      {
        id: "number-system",
        title: "Number System",
        topics: [
          {
            id: "number-hcf-lcm",
            title: "HCF LCM",
            videoUrl: "https://photos.app.goo.gl/ihdAvvQxbZtkrB917",
            questionPdfUrl: "https://drive.google.com/file/d/1HvyWLbj789Bbzy46ndPnkqtx6S-KFZPk/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1woKdgs-vEv2yVB41Dw3dstL2Guos4oaV/view?usp=drive_link"
          },
          {
            id: "number-types",
            title: "Types of Numbers and Divisibility Rules",
            videoUrl: "https://photos.app.goo.gl/3dCa6o2Ua1BPXRyH9",
            questionPdfUrl: "https://drive.google.com/file/d/1Dnm1gEmG_Pzd1pT_GJj2gEnelFjKlmis/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/16KeYtycmx9yHXbb9pIP_y_MD-mHjlSe1/view?usp=drive_link"
          },
          {
            id: "number-factorials",
            title: "Factorials",
            videoUrl: "https://photos.app.goo.gl/THqbwci4iWxHyWH19",
            questionPdfUrl: "https://drive.google.com/file/d/1ZpsEIMOgeJ7JNlJLLr_j8ypCr5KZx6DN/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1-E5zvreEykvLEY4jCwZ4cV0Rm-tRO7AH/view?usp=drive_link"
          },
          {
            id: "number-remainder-1",
            title: "Remainder and Factorial Part 1",
            videoUrl: "https://photos.app.goo.gl/X3BiAh52faGTjfcN8",
            questionPdfUrl: "https://drive.google.com/file/d/19V-CQi1wrZcF7mFtfLFoItAiVSvriTDg/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1jzAUugmUCROzsan2CqsVhw-y0gt26QP0/view?usp=drive_link"
          },
          {
            id: "number-remainder-2",
            title: "Remainder and Factorial Part 2",
            videoUrl: "https://photos.app.goo.gl/hu5H7PL6jdX2e1ZEA",
            questionPdfUrl: "https://drive.google.com/file/d/19V-CQi1wrZcF7mFtfLFoItAiVSvriTDg/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1jzAUugmUCROzsan2CqsVhw-y0gt26QP0/view?usp=drive_link"
          },
          {
            id: "number-remainder-3",
            title: "Remainder and Factorial Part 3",
            videoUrl: "https://photos.app.goo.gl/BJAexyettrLhwSaUA",
            questionPdfUrl: "https://drive.google.com/file/d/19V-CQi1wrZcF7mFtfLFoItAiVSvriTDg/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1jzAUugmUCROzsan2CqsVhw-y0gt26QP0/view?usp=drive_link"
          },
          {
            id: "number-remainder-4",
            title: "Remainder and Factorial Part 4",
            videoUrl: "https://photos.app.goo.gl/VoLRpQGwm8UpTenY7",
            questionPdfUrl: "https://drive.google.com/file/d/19V-CQi1wrZcF7mFtfLFoItAiVSvriTDg/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1jzAUugmUCROzsan2CqsVhw-y0gt26QP0/view?usp=drive_link"
          },
          {
            id: "number-advance",
            title: "Number System Advance",
            videoUrl: "https://photos.app.goo.gl/Ke7s1aaipXkNWMJq5",
            questionPdfUrl: "https://drive.google.com/file/d/10x8GI3dedoKci18fPe6IhAOHdE0P5cTw/view?usp=drive_link",
            solutionPdfUrl: "https://drive.google.com/file/d/1ZDlZTj0nO0tvKr7CioU6rQzfyainiP8O/view?usp=drive_link"
          }
        ]
      }
    ]
  }
];

export interface StudyResource {
  id: string;
  title: string;
  type: 'doc' | 'sheet' | 'book';
  link: string;
  description?: string;
}

export const studyResources: StudyResource[] = [
  {
    id: 'study-guide',
    title: 'More things to help you study',
    type: 'doc',
    link: 'https://docs.google.com/document/d/1gBGFchh0iRwoJR2YDJoUkHHd-KMnEr8czTRfNjJhROo/edit?usp=sharing'
  },
  {
    id: 'mba-resources',
    title: 'Free MBA prep Resources Sheet',
    type: 'sheet',
    link: 'https://docs.google.com/spreadsheets/d/121TJowkkWLeaPSAYp5Cokg0If9iwBtFDF6CZ5JWIYO0/edit?pli=1&gid=0#gid=0',
    description: '(This sheet belongs to Shweta Arora, and I have no connection to it)'
  }
];

export const bookResources: StudyResource[] = [
  {
    id: 'book-1000rc',
    title: '1OOO RC',
    type: 'book',
    link: 'https://drive.google.com/file/d/1wrmalGTL7o-CNOfCeYTIlQVbmAtd8xrV/view?usp=drive_link'
  },
  {
    id: 'book-di-lr',
    title: 'DI LR - A S- Tata Mcgraw hill',
    type: 'book',
    link: 'https://drive.google.com/file/d/1Aw0pL0nJfZSoxpEypRNQ-N8e8iAFtR1q/view?usp=drive_link'
  },
  {
    id: 'book-disha',
    title: 'Disha - 1994-2016 CAT Topic wise',
    type: 'book',
    link: 'https://drive.google.com/file/d/1TfOufRZf1V8BsjX4QHTNCxR5d9LjNEVH/view?usp=drive_link'
  },
  {
    id: 'book-formulas',
    title: 'FORMULAS',
    type: 'book',
    link: 'https://drive.google.com/file/d/1Tkurusa4C5mo4rAzmcCRAunRzymyO31t/view?usp=drive_link'
  },
  {
    id: 'book-greatest-rcs',
    title: 'Greatest RCs of All Time',
    type: 'book',
    link: 'https://drive.google.com/file/d/1jBDxXAOVlnlvecjZMJ99QALYxzfpZeOZ/view?usp=drive_link'
  },
  {
    id: 'book-psychometric',
    title: 'How to Pass Graduate Psychometric Tests Essential Preparation for Numerical and Verbal Ability Tests Plus Personality Questionnaires',
    type: 'book',
    link: 'https://drive.google.com/file/d/1vBzHLhm1ZhNwwbj52JyFBL73tAhi2lv-/view?usp=drive_link'
  },
  {
    id: 'book-nmat',
    title: 'NMAT by GMAC Test - Practice Sample Questions',
    type: 'book',
    link: 'https://drive.google.com/file/d/1KExETYE-NEGK0T-L6VkMjVEPZ7c_Z-1J/view?usp=drive_link'
  },
  {
    id: 'book-qa-tata',
    title: 'QA - A S- Tata Mcgraw hill - 6th Edition',
    type: 'book',
    link: 'https://drive.google.com/file/d/1cK64iu7I8RFlV6AT_VkcXwTwFLE4oJvg/view?usp=drive_link'
  },
  {
    id: 'book-rs-reasoning',
    title: 'RS Aggarwal Reasoning Book (mainly for NON CAT)',
    type: 'book',
    link: 'https://drive.google.com/file/d/17sSffh8BKCEnppJtqIGBw5HzocNjbDLU/view?usp=drive_link'
  },
  {
    id: 'book-rs-verbal',
    title: 'RS Aggarwal Verbal Reasoning Book',
    type: 'book',
    link: 'https://drive.google.com/file/d/1lEYBp0q2CWheYMeo_Y74eRGs1moJrooh/view?usp=drive_link'
  }
];

