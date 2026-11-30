"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Share2 } from "lucide-react";
import { FaFacebook, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface ISocialLinksState {
  facebook: string;
  youtube: string;
  twitter: string;
  instagram: string;
}

interface ArticleSocialLinksSectionProps {
  value: ISocialLinksState;
  onChange: (field: keyof ISocialLinksState, value: string) => void;
  errors?: Partial<Record<keyof ISocialLinksState, string>>;
}

export default function ArticleSocialLinksSection({
  value,
  onChange,
  errors,
}: ArticleSocialLinksSectionProps) {
  const activeCount = Object.values(value).filter((val) => Boolean(val?.trim())).length;
  const [isOpen, setIsOpen] = useState<boolean>(activeCount > 0 || true);

  return (
    <Card className="rounded-xl border border-gray-200 bg-white shadow-none">
      <CardHeader
        className="cursor-pointer select-none p-5 transition hover:bg-gray-50/50"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#176B45]/10 text-[#176B45]">
              <Share2 className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-base font-semibold text-gray-900">
                  Social Links
                </CardTitle>
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-normal text-gray-500">
                  Optional
                </span>
                {activeCount > 0 && (
                  <span className="rounded-full bg-[#176B45]/10 px-2 py-0.5 text-xs font-medium text-[#176B45]">
                    {activeCount} active
                  </span>
                )}
              </div>
              <CardDescription className="mt-0.5 text-xs text-gray-500">
                Add optional social media post or profile links for this article.
              </CardDescription>
            </div>
          </div>

          <button
            type="button"
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
            aria-label="Toggle social links"
          >
            {isOpen ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </CardHeader>

      {isOpen && (
        <CardContent className="border-t border-gray-100 p-5 pt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Facebook */}
            <div className="space-y-1.5">
              <Label
                htmlFor="social-facebook"
                className="flex items-center gap-2 text-xs font-medium text-gray-700"
              >
                <FaFacebook className="h-3.5 w-3.5 text-[#1877F2]" />
                <span>Facebook URL</span>
              </Label>
              <Input
                id="social-facebook"
                type="text"
                value={value.facebook}
                onChange={(e) => onChange("facebook", e.target.value)}
                placeholder="https://facebook.com/..."
                className="h-10 text-sm border-gray-200 focus-visible:border-[#176B45] focus-visible:ring-[#176B45]/20"
              />
            </div>

            {/* YouTube */}
            <div className="space-y-1.5">
              <Label
                htmlFor="social-youtube"
                className="flex items-center gap-2 text-xs font-medium text-gray-700"
              >
                <FaYoutube className="h-3.5 w-3.5 text-[#FF0000]" />
                <span>YouTube URL</span>
              </Label>
              <Input
                id="social-youtube"
                type="text"
                value={value.youtube}
                onChange={(e) => onChange("youtube", e.target.value)}
                placeholder="https://youtube.com/..."
                className="h-10 text-sm border-gray-200 focus-visible:border-[#176B45] focus-visible:ring-[#176B45]/20"
              />
            </div>

            {/* X / Twitter */}
            <div className="space-y-1.5">
              <Label
                htmlFor="social-twitter"
                className="flex items-center gap-2 text-xs font-medium text-gray-700"
              >
                <FaXTwitter className="h-3.5 w-3.5 text-gray-900" />
                <span>X / Twitter URL</span>
              </Label>
              <Input
                id="social-twitter"
                type="text"
                value={value.twitter}
                onChange={(e) => onChange("twitter", e.target.value)}
                placeholder="https://x.com/..."
                className="h-10 text-sm border-gray-200 focus-visible:border-[#176B45] focus-visible:ring-[#176B45]/20"
              />
            </div>

            {/* Instagram */}
            <div className="space-y-1.5">
              <Label
                htmlFor="social-instagram"
                className="flex items-center gap-2 text-xs font-medium text-gray-700"
              >
                <FaInstagram className="h-3.5 w-3.5 text-[#E4405F]" />
                <span>Instagram URL</span>
              </Label>
              <Input
                id="social-instagram"
                type="text"
                value={value.instagram}
                onChange={(e) => onChange("instagram", e.target.value)}
                placeholder="https://instagram.com/..."
                className="h-10 text-sm border-gray-200 focus-visible:border-[#176B45] focus-visible:ring-[#176B45]/20"
              />
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
