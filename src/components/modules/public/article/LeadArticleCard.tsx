// import Link from "next/link";

// import type { IArticle } from "@/types";

// interface Props {
//   article: IArticle;
// }

// const FALLBACK_THUMBNAIL =
//   "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80";

// /**
//  * Large lead card used at the top of the Category page.
//  * Full-bleed image with the headline overlaid on the bottom.
//  */
// export default function LeadArticleCard({ article }: Props) {
//   const thumbnailSrc = article.thumbnail?.trim() || FALLBACK_THUMBNAIL;

//   return (
//     <article className="group relative h-full min-h-[300px] overflow-hidden rounded-xl bg-[#104B34] sm:min-h-[380px]">
//       <Link
//         href={`/article/${article.articleId}`}
//         className="relative flex h-full min-h-[300px] flex-col justify-end sm:min-h-[380px]"
//       >
//         {/* Thumbnail */}
//         <img
//           src={thumbnailSrc}
//           alt={article.title}
//           loading="lazy"
//           className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
//         />

//         {/* Overlay so the headline stays readable */}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />

//         {/* Status badges */}
//         <div className="absolute left-4 top-4 flex flex-wrap gap-2">
//           {article.isBreaking && (
//             <span className="rounded-sm bg-red-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
//               ব্রেকিং
//             </span>
//           )}

//           {article.isFeatured && !article.isBreaking && (
//             <span className="rounded-sm bg-[#F5C542] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#26352D]">
//               ফিচার্ড
//             </span>
//           )}
//         </div>

//         {/* Headline */}
//         <div className="relative p-4 sm:p-6">
//           <span className="inline-flex w-fit items-center rounded-full bg-[#176B45] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
//             {article.category?.name ?? "সংবাদ"}
//           </span>

//           <h2 className="mt-3 line-clamp-3 text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#F5C542] sm:text-2xl sm:leading-9">
//             {article.title}
//           </h2>

//           <div className="mt-3 flex items-center gap-3 text-xs text-white/75">
//             {article.createdAt && (
//               <time dateTime={article.createdAt}>
//                 {new Date(article.createdAt).toLocaleDateString("bn-BD", {
//                   day: "numeric",
//                   month: "long",
//                   year: "numeric",
//                 })}
//               </time>
//             )}

//             {Boolean(article.videoUrl) && (
//               <span className="rounded-sm bg-white/15 px-2 py-0.5 font-semibold">
//                 ভিডিও
//               </span>
//             )}
//           </div>
//         </div>
//       </Link>
//     </article>
//   );
// }
