"use client";

import { useEffect, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import { Extension } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import YouTube from "@tiptap/extension-youtube";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";

import {
  Undo2,
  Redo2,
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Link as LinkIcon,
  Unlink,
  Heading2,
  Heading3,
  Pilcrow,
  ImagePlus,
  Video,
  X,
  Palette,
  Type,
  Check,
} from "lucide-react";

import type { ArticleLanguage } from "@/types";

/* -------------------------------------------------------------------------- */
/*                         CUSTOM FONT SIZE EXTENSION                        */
/* -------------------------------------------------------------------------- */

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    fontSize: {
      setFontSize: (fontSize: string) => ReturnType;
      unsetFontSize: () => ReturnType;
    };
  }
}

const FontSize = Extension.create({
  name: "fontSize",

  addGlobalAttributes() {
    return [
      {
        types: ["textStyle"],
        attributes: {
          fontSize: {
            default: null,

            parseHTML: (element) => {
              return element.style.fontSize || null;
            },

            renderHTML: (attributes) => {
              if (!attributes.fontSize) return {};

              return {
                style: `font-size: ${attributes.fontSize}`,
              };
            },
          },
        },
      },
    ];
  },

  addCommands() {
    return {
      setFontSize:
        (fontSize: string) =>
        ({ chain }) => {
          return chain().setMark("textStyle", { fontSize }).run();
        },

      unsetFontSize:
        () =>
        ({ chain }) => {
          return chain()
            .setMark("textStyle", { fontSize: null })
            .removeEmptyTextStyle()
            .run();
        },
    };
  },
});

/* -------------------------------------------------------------------------- */
/*                                  TYPES                                     */
/* -------------------------------------------------------------------------- */

interface ArticleContentEditorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  language?: ArticleLanguage;
}

type MediaKind = "image" | "video";

/* -------------------------------------------------------------------------- */
/*                                  HELPERS                                   */
/* -------------------------------------------------------------------------- */

function normalizeUrl(input: string) {
  const url = input.trim();

  if (!url) return null;

  try {
    return new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`);
  } catch {
    return null;
  }
}

const fontSizes = [
  { label: "১২ px", value: "12px" },
  { label: "১৪ px", value: "14px" },
  { label: "১৬ px", value: "16px" },
  { label: "১৮ px", value: "18px" },
  { label: "২০ px", value: "20px" },
  { label: "২৪ px", value: "24px" },
  { label: "২৮ px", value: "28px" },
  { label: "৩২ px", value: "32px" },
];

const colorPresets = [
  "#111827",
  "#374151",
  "#6B7280",
  "#DC2626",
  "#EA580C",
  "#D97706",
  "#16A34A",
  "#176B45",
  "#0891B2",
  "#2563EB",
  "#7C3AED",
  "#DB2777",
];

const toolbarButton = (active = false, disabled = false) =>
  `flex size-9 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
    active
      ? "bg-[#176B45] text-white shadow-sm"
      : "text-gray-600 hover:bg-[#E9F3EC] hover:text-[#176B45]"
  } ${disabled ? "cursor-not-allowed opacity-30" : "cursor-pointer"}`;

/* -------------------------------------------------------------------------- */
/*                              MAIN COMPONENT                                */
/* -------------------------------------------------------------------------- */

export default function ArticleContentEditor({
  value,
  onChange,
  error,
  language = "bn",
}: ArticleContentEditorProps) {
  const [linkUrl, setLinkUrl] = useState("");
  const [showLinkInput, setShowLinkInput] = useState(false);

  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaKind, setMediaKind] = useState<MediaKind>("image");
  const [showMediaInput, setShowMediaInput] = useState(false);

  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedColor, setSelectedColor] = useState("#111827");

  const [selectedFontSize, setSelectedFontSize] = useState("16px");

  /* ---------------------------------------------------------------------- */
  /*                                  EDITOR                                */
  /* ---------------------------------------------------------------------- */

  const editor = useEditor({
    immediatelyRender: false,

    extensions: [
      StarterKit,
      Underline,
      TextStyle,
      Color,
      FontSize,

      Link.configure({
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,

        HTMLAttributes: {
          target: "_blank",
          rel: "noopener noreferrer",
          class: "article-content-link",
        },
      }),

      TextAlign.configure({
        types: ["heading", "paragraph"],
        alignments: ["left", "center", "right", "justify"],
      }),

      Image.configure({
        HTMLAttributes: {
          class: "article-content-image",
        },
      }),

      YouTube.configure({
        width: 640,
        height: 360,

        HTMLAttributes: {
          class: "article-content-video",
        },
      }),

      Placeholder.configure({
        placeholder:
          language === "bn"
            ? "সম্পূর্ণ সংবাদ এখানে লিখুন..."
            : "Write your full article content here...",
      }),
    ],

    content: value || "",

    editorProps: {
      attributes: {
        class:
          "article-editor-content min-h-[400px] px-6 py-5 text-left text-[16px] leading-8 text-gray-800 focus:outline-none",

        dir: "ltr",
        lang: language,
      },
    },

    onCreate: ({ editor: currentEditor }) => {
      currentEditor.commands.setTextAlign("left");
    },

    onUpdate: ({ editor: currentEditor }) => {
      onChange(currentEditor.getHTML());
    },
  });

  /* ---------------------------------------------------------------------- */
  /*                         EXTERNAL CONTENT SYNC                          */
  /* ---------------------------------------------------------------------- */

  useEffect(() => {
    if (!editor) return;

    const currentContent = editor.getHTML();

    if (value !== currentContent) {
      editor.commands.setContent(value || "", {
        emitUpdate: false,
      });
    }
  }, [editor, value]);

  /* ---------------------------------------------------------------------- */
  /*                              LINK HANDLER                              */
  /* ---------------------------------------------------------------------- */

  const addLink = () => {
    const parsedUrl = normalizeUrl(linkUrl);

    if (!parsedUrl || !["http:", "https:"].includes(parsedUrl.protocol)) {
      return;
    }

    editor
      ?.chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: parsedUrl.href })
      .run();

    setLinkUrl("");
    setShowLinkInput(false);
  };

  /* ---------------------------------------------------------------------- */
  /*                              MEDIA HANDLER                             */
  /* ---------------------------------------------------------------------- */

  const addMedia = () => {
    const parsedUrl = normalizeUrl(mediaUrl);

    if (!parsedUrl || !["http:", "https:"].includes(parsedUrl.protocol)) {
      return;
    }

    if (mediaKind === "image") {
      editor?.chain().focus().setImage({ src: parsedUrl.href }).run();
    } else {
      editor?.chain().focus().setYoutubeVideo({ src: parsedUrl.href }).run();
    }

    setMediaUrl("");
    setShowMediaInput(false);
  };

  /* ---------------------------------------------------------------------- */
  /*                              COLOR HANDLER                             */
  /* ---------------------------------------------------------------------- */

  const applyColor = (color: string) => {
    setSelectedColor(color);

    editor?.chain().focus().setColor(color).run();
  };

  const removeColor = () => {
    editor?.chain().focus().unsetColor().run();

    setShowColorPicker(false);
  };

  /* ---------------------------------------------------------------------- */
  /*                            FONT SIZE HANDLER                           */
  /* ---------------------------------------------------------------------- */

  const applyFontSize = (fontSize: string) => {
    setSelectedFontSize(fontSize);

    editor?.chain().focus().setFontSize(fontSize).run();
  };

  const resetFontSize = () => {
    editor?.chain().focus().unsetFontSize().run();

    setSelectedFontSize("16px");
  };

  /* ---------------------------------------------------------------------- */
  /*                              EDITOR COUNTS                             */
  /* ---------------------------------------------------------------------- */

  if (!editor) {
    return (
      <div className="min-h-[450px] animate-pulse rounded-2xl border border-gray-200 bg-gray-50" />
    );
  }

  const plainText = editor.getText();

  const characterCount = plainText.length;

  const wordCount = plainText.trim() ? plainText.trim().split(/\s+/).length : 0;

  /* ---------------------------------------------------------------------- */
  /*                              TOOLBAR DATA                              */
  /* ---------------------------------------------------------------------- */

  const undoRedoButtons = [
    {
      label: "পূর্বাবস্থায় ফিরুন",
      icon: Undo2,
      action: () => editor.chain().focus().undo().run(),
      disabled: !editor.can().undo(),
    },
    {
      label: "আবার করুন",
      icon: Redo2,
      action: () => editor.chain().focus().redo().run(),
      disabled: !editor.can().redo(),
    },
  ];

  /* ---------------------------------------------------------------------- */
  /*                                   UI                                   */
  /* ---------------------------------------------------------------------- */

  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-200 ${
        error
          ? "border-red-400"
          : "border-gray-200 focus-within:border-[#176B45] focus-within:ring-4 focus-within:ring-[#176B45]/10"
      }`}
    >
      {/* EDITOR HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-white px-4 py-3">
        <div>
          <h3 className="text-sm font-bold text-gray-800">সংবাদের বিস্তারিত</h3>

          <p className="mt-1 text-xs text-gray-400">
            এখানে আপনার সংবাদের সম্পূর্ণ বিবরণ লিখুন এবং প্রয়োজনমতো সাজান।
          </p>
        </div>

        <span className="rounded-full bg-[#E9F3EC] px-3 py-1 text-xs font-semibold text-[#176B45]">
          {language === "bn" ? "বাংলা" : "English"}
        </span>
      </div>

      {/* TOOLBAR */}

      <div className="space-y-2 border-b border-gray-200 bg-gray-50/90 p-3">
        {/* ROW ONE */}

        <div className="flex flex-wrap items-center gap-1">
          {/* UNDO / REDO */}

          {undoRedoButtons.map(({ label, icon: Icon, action, disabled }) => (
            <button
              key={label}
              type="button"
              title={label}
              aria-label={label}
              disabled={disabled}
              onClick={action}
              className={toolbarButton(false, disabled)}
            >
              <Icon size={17} />
            </button>
          ))}

          <span className="mx-1 h-6 w-px bg-gray-200" />

          {/* PARAGRAPH */}

          <button
            type="button"
            title="সাধারণ অনুচ্ছেদ"
            aria-label="সাধারণ অনুচ্ছেদ"
            onClick={() => editor.chain().focus().setParagraph().run()}
            className={toolbarButton(editor.isActive("paragraph"))}
          >
            <Pilcrow size={17} />
          </button>

          {/* HEADING 2 */}

          <button
            type="button"
            title="বড় শিরোনাম"
            aria-label="বড় শিরোনাম"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
            className={toolbarButton(editor.isActive("heading", { level: 2 }))}
          >
            <Heading2 size={17} />
          </button>

          {/* HEADING 3 */}

          <button
            type="button"
            title="ছোট শিরোনাম"
            aria-label="ছোট শিরোনাম"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 3 }).run()
            }
            className={toolbarButton(editor.isActive("heading", { level: 3 }))}
          >
            <Heading3 size={17} />
          </button>

          <span className="mx-1 h-6 w-px bg-gray-200" />

          {/* BOLD */}

          <button
            type="button"
            title="বোল্ড"
            aria-label="বোল্ড"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={toolbarButton(editor.isActive("bold"))}
          >
            <Bold size={17} />
          </button>

          {/* ITALIC */}

          <button
            type="button"
            title="ইটালিক"
            aria-label="ইটালিক"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={toolbarButton(editor.isActive("italic"))}
          >
            <Italic size={17} />
          </button>

          {/* UNDERLINE */}

          <button
            type="button"
            title="আন্ডারলাইন"
            aria-label="আন্ডারলাইন"
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={toolbarButton(editor.isActive("underline"))}
          >
            <UnderlineIcon size={17} />
          </button>

          {/* STRIKE */}

          <button
            type="button"
            title="লেখার মাঝখানে দাগ"
            aria-label="লেখার মাঝখানে দাগ"
            onClick={() => editor.chain().focus().toggleStrike().run()}
            className={toolbarButton(editor.isActive("strike"))}
          >
            <Strikethrough size={17} />
          </button>
        </div>

        {/* ROW TWO */}

        <div className="flex flex-wrap items-center gap-1">
          {/* FONT SIZE */}

          <div className="flex h-9 items-center gap-1 rounded-lg border border-gray-200 bg-white px-2">
            <Type size={15} className="text-gray-500" />

            <select
              value={selectedFontSize}
              onChange={(event) => applyFontSize(event.target.value)}
              aria-label="লেখার আকার"
              title="লেখার আকার পরিবর্তন করুন"
              className="h-full w-[85px] cursor-pointer bg-transparent text-xs font-medium text-gray-700 outline-none"
            >
              {fontSizes.map((size) => (
                <option key={size.value} value={size.value}>
                  {size.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            title="লেখার আকার স্বাভাবিক করুন"
            aria-label="লেখার আকার স্বাভাবিক করুন"
            onClick={resetFontSize}
            className="flex h-9 items-center rounded-lg border border-gray-200 bg-white px-2 text-xs font-medium text-gray-600 transition hover:border-[#176B45] hover:text-[#176B45]"
          >
            স্বাভাবিক
          </button>

          <span className="mx-1 h-6 w-px bg-gray-200" />

          {/* TEXT COLOR */}

          <div className="relative">
            <button
              type="button"
              title="লেখার রং পরিবর্তন করুন"
              aria-label="লেখার রং পরিবর্তন করুন"
              onClick={() => setShowColorPicker((previous) => !previous)}
              className={`flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition ${
                showColorPicker
                  ? "border-[#176B45] bg-[#E9F3EC] text-[#176B45]"
                  : "border-gray-200 bg-white text-gray-700 hover:border-[#176B45]"
              }`}
            >
              <Palette size={16} />
              লেখার রং
              <span
                className="size-4 rounded-full border border-gray-300"
                style={{ backgroundColor: selectedColor }}
              />
            </button>

            {showColorPicker && (
              <div className="absolute left-0 top-11 z-50 w-64 rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-bold text-gray-800">
                    লেখার রং নির্বাচন করুন
                  </p>

                  <button
                    type="button"
                    onClick={() => setShowColorPicker(false)}
                    className="flex size-7 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                    aria-label="রং নির্বাচন বন্ধ করুন"
                  >
                    <X size={15} />
                  </button>
                </div>

                {/* PRESET COLORS */}

                <div className="grid grid-cols-6 gap-2">
                  {colorPresets.map((color) => (
                    <button
                      key={color}
                      type="button"
                      title={color}
                      onClick={() => applyColor(color)}
                      className="flex size-8 items-center justify-center rounded-lg border border-gray-200 transition hover:scale-110 hover:border-gray-400"
                      style={{ backgroundColor: color }}
                    >
                      {selectedColor === color && (
                        <Check size={15} className="text-white" />
                      )}
                    </button>
                  ))}
                </div>

                {/* CUSTOM COLOR */}

                <div className="mt-4 border-t border-gray-100 pt-3">
                  <label className="mb-2 block text-xs font-medium text-gray-600">
                    নিজের পছন্দের রং
                  </label>

                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={selectedColor}
                      onChange={(event) => applyColor(event.target.value)}
                      className="h-9 w-12 cursor-pointer rounded-md border border-gray-200 bg-white p-1"
                    />

                    <span className="text-xs font-medium text-gray-500">
                      {selectedColor.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* RESET COLOR */}

                <button
                  type="button"
                  onClick={removeColor}
                  className="mt-3 w-full rounded-lg border border-gray-200 py-2 text-xs font-semibold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  লেখার রং সরিয়ে দিন
                </button>
              </div>
            )}
          </div>

          <span className="mx-1 h-6 w-px bg-gray-200" />

          {/* ALIGNMENT */}

          <button
            type="button"
            title="বাম দিকে সাজান"
            aria-label="বাম দিকে সাজান"
            onClick={() => editor.chain().focus().setTextAlign("left").run()}
            className={toolbarButton(editor.isActive({ textAlign: "left" }))}
          >
            <AlignLeft size={17} />
          </button>

          <button
            type="button"
            title="মাঝখানে সাজান"
            aria-label="মাঝখানে সাজান"
            onClick={() => editor.chain().focus().setTextAlign("center").run()}
            className={toolbarButton(editor.isActive({ textAlign: "center" }))}
          >
            <AlignCenter size={17} />
          </button>

          <button
            type="button"
            title="ডান দিকে সাজান"
            aria-label="ডান দিকে সাজান"
            onClick={() => editor.chain().focus().setTextAlign("right").run()}
            className={toolbarButton(editor.isActive({ textAlign: "right" }))}
          >
            <AlignRight size={17} />
          </button>

          <button
            type="button"
            title="দুই পাশে সমানভাবে সাজান"
            aria-label="দুই পাশে সমানভাবে সাজান"
            onClick={() => editor.chain().focus().setTextAlign("justify").run()}
            className={toolbarButton(editor.isActive({ textAlign: "justify" }))}
          >
            <AlignJustify size={17} />
          </button>

          <span className="mx-1 h-6 w-px bg-gray-200" />

          {/* LISTS */}

          <button
            type="button"
            title="বুলেট লিস্ট"
            aria-label="বুলেট লিস্ট"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={toolbarButton(editor.isActive("bulletList"))}
          >
            <List size={18} />
          </button>

          <button
            type="button"
            title="নম্বরযুক্ত লিস্ট"
            aria-label="নম্বরযুক্ত লিস্ট"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={toolbarButton(editor.isActive("orderedList"))}
          >
            <ListOrdered size={18} />
          </button>
        </div>

        {/* ROW THREE */}

        <div className="flex flex-wrap items-center gap-1">
          {/* LINK */}

          <button
            type="button"
            title="লিংক যোগ করুন"
            aria-label="লিংক যোগ করুন"
            onClick={() => {
              setLinkUrl(editor.getAttributes("link").href || "");
              setShowLinkInput(true);
            }}
            className={toolbarButton(editor.isActive("link"))}
          >
            <LinkIcon size={17} />
          </button>

          {editor.isActive("link") && (
            <button
              type="button"
              title="লিংক সরান"
              aria-label="লিংক সরান"
              onClick={() => editor.chain().focus().unsetLink().run()}
              className={toolbarButton()}
            >
              <Unlink size={17} />
            </button>
          )}

          {/* IMAGE */}

          <button
            type="button"
            title="ছবি যোগ করুন"
            aria-label="ছবি যোগ করুন"
            onClick={() => {
              setMediaKind("image");
              setShowMediaInput(true);
            }}
            className={toolbarButton(editor.isActive("image"))}
          >
            <ImagePlus size={17} />
          </button>

          {/* VIDEO */}

          <button
            type="button"
            title="ইউটিউব ভিডিও যোগ করুন"
            aria-label="ইউটিউব ভিডিও যোগ করুন"
            onClick={() => {
              setMediaKind("video");
              setShowMediaInput(true);
            }}
            className={toolbarButton(editor.isActive("youtube"))}
          >
            <Video size={17} />
          </button>
        </div>
      </div>

      {/* LINK INPUT */}

      {showLinkInput && (
        <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 bg-[#F5F8F5] p-3">
          <input
            type="url"
            value={linkUrl}
            onChange={(event) => setLinkUrl(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addLink();
              }

              if (event.key === "Escape") {
                setShowLinkInput(false);
              }
            }}
            placeholder="লিংকের URL লিখুন"
            autoFocus
            className="h-10 min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#176B45]"
          />

          <button
            type="button"
            onClick={addLink}
            className="h-10 rounded-lg bg-[#176B45] px-4 text-xs font-semibold text-white transition hover:bg-[#104B34]"
          >
            লিংক যুক্ত করুন
          </button>

          <button
            type="button"
            onClick={() => setShowLinkInput(false)}
            className="h-10 rounded-lg border border-gray-200 px-3 text-xs font-medium text-gray-600 transition hover:bg-white"
          >
            বাতিল
          </button>
        </div>
      )}

      {/* MEDIA INPUT */}

      {showMediaInput && (
        <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 bg-[#F5F8F5] p-3">
          <select
            value={mediaKind}
            onChange={(event) => setMediaKind(event.target.value as MediaKind)}
            className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-xs outline-none"
          >
            <option value="image">ছবি</option>
            <option value="video">ইউটিউব ভিডিও</option>
          </select>

          <input
            type="url"
            value={mediaUrl}
            onChange={(event) => setMediaUrl(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addMedia();
              }

              if (event.key === "Escape") {
                setShowMediaInput(false);
              }
            }}
            placeholder={
              mediaKind === "image"
                ? "ছবির URL লিখুন"
                : "ইউটিউব ভিডিওর URL লিখুন"
            }
            autoFocus
            className="h-10 min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#176B45]"
          />

          <button
            type="button"
            onClick={addMedia}
            className="h-10 rounded-lg bg-[#176B45] px-4 text-xs font-semibold text-white transition hover:bg-[#104B34]"
          >
            যুক্ত করুন
          </button>

          <button
            type="button"
            onClick={() => setShowMediaInput(false)}
            aria-label="মিডিয়া ইনপুট বন্ধ করুন"
            className="flex size-10 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-white"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* EDITOR AREA */}

      <div className="article-editor-wrapper bg-white">
        <EditorContent editor={editor} />
      </div>

      {/* FOOTER */}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 bg-gray-50 px-4 py-3">
        <p className="text-xs text-gray-400">
          রিচ টেক্সট এডিটর · {language === "bn" ? "বাংলা" : "English"}
        </p>

        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span>{wordCount} শব্দ</span>
          <span className="h-3 w-px bg-gray-300" />
          <span>{characterCount} অক্ষর</span>
        </div>
      </div>

      {/* EDITOR STYLES */}

      <style jsx global>{`
        .article-editor-content {
          min-height: 400px;
          width: 100%;
          direction: ltr;
          text-align: left;
          outline: none;
          overflow-wrap: anywhere;
        }

        .article-editor-content p {
          margin-top: 0.75rem;
          margin-bottom: 0.75rem;
          text-align: left;
          line-height: 1.9;
        }

        .article-editor-content h1 {
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
          font-size: 2rem;
          font-weight: 700;
          line-height: 1.4;
          text-align: left;
        }

        .article-editor-content h2 {
          margin-top: 1.25rem;
          margin-bottom: 0.75rem;
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1.5;
          text-align: left;
        }

        .article-editor-content h3 {
          margin-top: 1rem;
          margin-bottom: 0.5rem;
          font-size: 1.25rem;
          font-weight: 700;
          line-height: 1.5;
          text-align: left;
        }

        .article-editor-content ul {
          margin: 1rem 0;
          padding-left: 1.75rem;
          list-style-type: disc;
        }

        .article-editor-content ol {
          margin: 1rem 0;
          padding-left: 1.75rem;
          list-style-type: decimal;
        }

        .article-editor-content li {
          margin: 0.35rem 0;
          padding-left: 0.25rem;
          text-align: left;
        }

        .article-editor-content blockquote {
          margin: 1.25rem 0;
          border-left: 4px solid #176b45;
          padding: 0.75rem 1rem;
          background: #f5f8f5;
          color: #4b5563;
          font-style: italic;
        }

        .article-editor-content a {
          color: #176b45;
          text-decoration: underline;
          text-underline-offset: 3px;
          cursor: pointer;
        }

        .article-editor-content img {
          display: block;
          max-width: 100%;
          height: auto;
          margin: 1.25rem auto;
          border-radius: 0.75rem;
        }

        .article-editor-content iframe {
          display: block;
          width: 100%;
          max-width: 640px;
          aspect-ratio: 16 / 9;
          height: auto;
          margin: 1.25rem auto;
          border: 0;
          border-radius: 0.75rem;
        }

        .article-editor-content p.is-editor-empty:first-child::before {
          color: #9ca3af;
          content: attr(data-placeholder);
          float: left;
          height: 0;
          pointer-events: none;
        }

        .article-editor-content:focus {
          outline: none;
        }

        .article-editor-content ::selection {
          background: rgba(23, 107, 69, 0.18);
        }
      `}</style>
    </div>
  );
}
