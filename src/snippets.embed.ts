// Code for the non-default tabs of the Forms embed boards (written by the embed docs generator).
import type { Snippet } from "./snippets"

export const EMBED_SNIPPETS: Record<string, Record<string, Snippet>> = {
  "EmbedHtml#0": {
    "SvelteKit": {
      "lang": "html",
      "code": "<!-- src/app.html, inside <head> -->\n<script src=\"https://f.metigan.io/embed/v1.js\" async></script>\n\n<!-- src/routes/contact/+page.svelte -->\n<div data-metigan-form=\"form-6710f3a2c9e77b1a2d4e5f60\" data-theme=\"minimal\"></div>"
    },
    "Astro": {
      "lang": "html",
      "code": "---\n// src/pages/contact.astro\n---\n<div data-metigan-form=\"form-6710f3a2c9e77b1a2d4e5f60\" data-theme=\"minimal\"></div>\n<script is:inline src=\"https://f.metigan.io/embed/v1.js\" async></script>"
    }
  },
  "EmbedReact#0": {
    "pnpm": {
      "lang": "sh",
      "code": "$ pnpm add @metigan/forms"
    },
    "yarn": {
      "lang": "sh",
      "code": "$ yarn add @metigan/forms"
    }
  },
  "EmbedReact#1": {
    "Pages Router": {
      "lang": "js",
      "code": "// pages/contact.tsx\nimport { MetiganForm } from \"@metigan/forms/react\"\nimport { useRouter } from \"next/router\"\n\nexport default function Contact() {\n  const router = useRouter()\n  return (\n    <MetiganForm\n      formId=\"form-6710f3a2c9e77b1a2d4e5f60\"\n      theme=\"minimal\"\n      onSuccess={() => router.push(\"/thanks\")}\n    />\n  )\n}"
    },
    "Vite + React": {
      "lang": "js",
      "code": "// src/Contact.tsx\nimport { MetiganForm } from \"@metigan/forms/react\"\n\nexport function Contact() {\n  return <MetiganForm formId=\"form-6710f3a2c9e77b1a2d4e5f60\" theme=\"metigan\" />\n}"
    }
  },
  "EmbedVue#0": {
    "Nuxt": {
      "lang": "html",
      "code": "<!-- pages/contact.vue -->\n<script setup>\nimport { MetiganForm } from \"@metigan/forms/vue\"\n</script>\n\n<template>\n  <MetiganForm form-id=\"form-6710f3a2c9e77b1a2d4e5f60\" theme=\"minimal\" @success=\"navigateTo('/thanks')\" />\n</template>"
    }
  },
  "EmbedVue#1": {
    "nuxt.config.ts": {
      "lang": "js",
      "code": "export default defineNuxtConfig({\n  app: {\n    head: {\n      script: [{ src: \"https://f.metigan.io/embed/v1.js\", async: true }],\n    },\n  },\n})"
    }
  },
  "EmbedAngular#0": {
    "main.ts (npm)": {
      "lang": "js",
      "code": "// npm i @metigan/forms\n// Same as the script, bundled with your app (no script-src for f.metigan.io needed).\nimport \"@metigan/forms/embed\"\n\nimport { bootstrapApplication } from \"@angular/platform-browser\"\nimport { AppComponent } from \"./app/app.component\"\n\nbootstrapApplication(AppComponent)"
    }
  },
  "EmbedOwnHtml#0": {
    "JavaScript": {
      "lang": "js",
      "code": "const q = new URLSearchParams(location.search)\nif (q.get(\"mtg_form\") === \"form-6710f3a2c9e77b1a2d4e5f60\" && q.has(\"mtg_error\")) {\n  document.querySelector(\".form-error\").textContent = q.get(\"mtg_error\")\n}"
    }
  },
  "EmbedServer#0": {
    "Symfony": {
      "lang": "php",
      "code": "// src/Controller/ContactController.php\nuse Metigan\\MetiganClient;\nuse Symfony\\Component\\HttpFoundation\\Request;\nuse Symfony\\Component\\Routing\\Attribute\\Route;\n\nclass ContactController extends AbstractController\n{\n    #[Route('/contact', methods: ['POST'])]\n    public function submit(Request $request): Response\n    {\n        $metigan = new MetiganClient($_ENV['METIGAN_API_KEY']);\n        $metigan->forms()->submit('form-6710f3a2c9e77b1a2d4e5f60', [\n            'full_name' => $request->request->get('full_name'),\n            'email'     => $request->request->get('email'),\n        ]);\n\n        return $this->redirect('/thanks');\n    }\n}"
    },
    "Plain PHP": {
      "lang": "php",
      "code": "<?php\n// contact.php\nrequire __DIR__ . '/vendor/autoload.php';\n\nuse Metigan\\MetiganClient;\n\nif ($_SERVER['REQUEST_METHOD'] === 'POST') {\n    $metigan = new MetiganClient(getenv('METIGAN_API_KEY'));\n    $metigan->forms()->submit('form-6710f3a2c9e77b1a2d4e5f60', [\n        'full_name' => trim($_POST['full_name'] ?? ''),\n        'email'     => trim($_POST['email'] ?? ''),\n        'topics'    => $_POST['topics'] ?? [],   // checkbox: a list\n    ]);\n    header('Location: /thanks', true, 303);\n    exit;\n}"
    }
  },
  "EmbedServer#1": {
    "Express": {
      "lang": "js",
      "code": "import express from \"express\"\nimport Metigan from \"metigan\"\n\nconst app = express()\nconst metigan = new Metigan({ apiKey: process.env.METIGAN_API_KEY })\n\napp.post(\"/contact\", express.urlencoded({ extended: true }), async (req, res) => {\n  try {\n    await metigan.forms.submit({\n      formId: \"form-6710f3a2c9e77b1a2d4e5f60\",\n      data: { full_name: req.body.full_name, email: req.body.email },\n    })\n    res.redirect(303, \"/thanks\")\n  } catch (err) {\n    res.status(400).send(err.message)\n  }\n})"
    },
    "cURL": {
      "lang": "sh",
      "code": "curl -X POST https://api.metigan.io/api/submissions \\\n  -H \"X-API-Key: $METIGAN_API_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"formId\": \"form-6710f3a2c9e77b1a2d4e5f60\", \"data\": {\"full_name\": \"Ana Lima\", \"email\": \"ana@client.com\"}}' "
    }
  },
  "EmbedJsApi#0": {
    "Tag Manager": {
      "lang": "js",
      "code": "document.addEventListener(\"metigan:success\", (e) => {\n  window.dataLayer = window.dataLayer || []\n  window.dataLayer.push({\n    event: \"metigan_form_success\",\n    formId: e.target.getAttribute(\"data-metigan-form\"),\n  })\n})"
    },
    "Meta Pixel": {
      "lang": "js",
      "code": "document.addEventListener(\"metigan:success\", () => {\n  fbq(\"track\", \"Lead\")\n})"
    }
  }
}
