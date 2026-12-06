import { PostProps } from "@/components/types";
import { Col, ExtraSmall, H2, Muted, P, Row, Spacer } from "@/components/ui";
import Link from "next/link";
import React from "react";

export const PostCard: React.FC<PostProps> = ({
  slug,
  title,
  description,
  contentType,
  date,
  year,
  thumbnail,
  starred,
  hasDemo,
  externalUrl,
  ...props
}) => {
  return (
    <Col
      className={`group flex h-[380px] md:h-[430px] w-[340px] md:w-[430px]  bg-white cursor-pointer scale-[100%] hover:scale-[102%] transition-all duration-300 py-4`}
    >
      <Link
        href={externalUrl ?? `/projects/${year}/${slug}`}
        passHref
        className="w-full h-full"
        target={externalUrl ? "_blank" : undefined}
        rel={externalUrl ? "noopener noreferrer" : undefined}
      >
        <Col className="relative overflow-hidden w-full h-full">
          {hasDemo && (
            // Sits in the thumbnail's top-right corner, which is also the
            // column's, and clips to the thumbnail's rounded edge.
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-16 w-16 overflow-hidden rounded-tr-2xl">
              <div className="absolute inset-0 bg-pop [clip-path:polygon(0_0,100%_0,100%_100%)]" />
              {/* Centred on the triangle's centroid, (2/3, 1/3) of the box. */}
              <span className="absolute left-[66.67%] top-[33.33%] -translate-x-1/2 -translate-y-1/2 rotate-45 whitespace-nowrap text-[13px] font-semibold leading-none text-white">
                Try It!
              </span>
            </div>
          )}
          {thumbnail.endsWith(".mov") || thumbnail.endsWith(".mp4") ? (
            <video
              src={thumbnail}
              autoPlay
              loop
              muted
              playsInline
              disablePictureInPicture
              disableRemotePlayback
              className="inset-0 w-full h-full object-cover aspect-video rounded-2xl"
              preload="auto"
            />
          ) : (
            <img
              src={thumbnail}
              alt={title}
              loading="lazy"
              className="inset-0 w-full h-full object-cover aspect-video rounded-2xl"
            />
          )}

          <Spacer size={32} />

          {/* Content area as flex column */}
          <Col className="min-w-0 h-full flex flex-col">
            <Muted className="text-gray-500">{contentType}</Muted>
            <H2>{title}</H2>
            {/* <Spacer size={8} /> */}
            {/* <P className="line-clamp-3">{description}</P> */}
            <Row className="items-center justify-between mt-auto">
              <ExtraSmall>{date}</ExtraSmall>
            </Row>
          </Col>
        </Col>
      </Link>
    </Col>
  );
};
