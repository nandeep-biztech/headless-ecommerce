import { QuoteAPI } from 'headless-api-wrapper-types'
import Link from 'next/link'
import React from 'react'

interface Props {
  comments: QuoteAPI.QuoteCommentListResult;
  localization: {
    communicationHistory: string;
    attachments: string;
    attachment: string;
  }
}

const QuoteCommentListing = ({ comments, localization }: Props) => {
  const getFileName = (url: string) => {
    return url.split('/').pop() || '';
  }

  return (
    <>
      {comments?.length > 0 ? (
        <>
          <h3 className='text-xl lg:text-2xl 2xl:text-3xl font-medium mb-5'>{localization.communicationHistory}</h3>
          <div>
            <ul className='list-disc ps-10 *:mb-3'>
              {comments.map((comment) => (
                <li key={comment.createdAt}>
                  <p className='font-medium'>{comment.commentBy} <span className='text-lightgray text-sm font-normal'>({comment.createdAt})</span></p>
                  <p dangerouslySetInnerHTML={{ __html: comment.comment }} />
                  {comment.attachments?.length > 0 && (
                    <>
                      <p className='font-medium mt-1'>{localization.attachments} :</p>
                      <ul className='list-disc ps-10'>
                        {comment.attachments.map((attachment, index) => (
                          <li key={index}>
                              <Link href={attachment} className='underline underline-offset-2 decoration-from-font'>
                                {getFileName(attachment)}
                              </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : null}
    </>
  )
}

export default QuoteCommentListing
