import { QuoteCommentForm, QuoteCommentFormData } from 'headless-ui-components/Quote'
import React from 'react'

interface Props{
  quoteId: number,
}
const QuoteCommentSection = ({
  quoteId
}: Props) => {
  const handleQuoteCommentAdd = (data: QuoteCommentFormData, reset: () => void) => {
    console.log("data", data)
  }
  return (
    <div className='bg-zinc-200 p-4 md:p-7 rounded-lg mt-5'>
      <QuoteCommentForm
        quoteId={quoteId}
        localization={{
          comment: "Comment",
          chooseFile: "Choose File"
        }}
        onFormSubmit={handleQuoteCommentAdd}
      />
    </div>
  )
}

export default QuoteCommentSection
