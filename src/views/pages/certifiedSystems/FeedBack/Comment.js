import React, { useState } from 'react'
import { CButton } from '@coreui/react'
import { MessageSquare } from 'lucide-react'
import ReplyForm from './ReplyForm'
import AvatarWithStatus from './AvatarWithStatus'
import dayjs from 'dayjs'

const Comment = ({ comment, onReply }) => {
  const [isReplying, setIsReplying] = useState(false)

  const handleReply = (message) => {
    onReply(comment.id, message)
    setIsReplying(false)
  }

  return (
    <div className="flex items-start space-x-4 relative">
      <div className="absolute left-10 top-14 bottom-0 w-px bg-gray-300"></div>

      <AvatarWithStatus isOnline={comment.isOnline} size="lg" />

      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-gray-800">{comment.name}</h4>
          <span className="text-xs text-gray-500">
            {dayjs(comment.timestamp).format('MMM D, YYYY h:mm A')}
          </span>
        </div>

        <div className="mt-1 bg-gray-200 text-gray-700 px-3 py-2 rounded-r-lg rounded-b-lg rounded-tl-none">
          {comment.message}
        </div>

        <CButton
          color="link"
          size="sm"
          className="flex items-center mt-2 text-blue-600 hover:text-blue-800"
          onClick={() => setIsReplying(!isReplying)}
        >
          <MessageSquare size={16} className="mr-1" />
          Reply
        </CButton>

        {isReplying && (
          <div className="mt-2 ml-8">
            <ReplyForm onSend={handleReply} placeholder="Send a reply" autoFocus />
          </div>
        )}

        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-4 ml-8 space-y-4">
            {comment.replies.map((reply) => (
              <div key={reply.id} className="flex items-start space-x-4 relative">
                <div className="absolute left-10 top-14 bottom-0 w-px bg-gray-300"></div>

                <AvatarWithStatus isOnline={reply.isOnline} size="md" />

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h5 className="text-sm font-semibold text-gray-800">{reply.name}</h5>
                    <span className="text-xs text-gray-500">
                      {dayjs(reply.timestamp).format('MMM D, YYYY h:mm A')}
                    </span>
                  </div>

                  <div className="mt-1 bg-gray-200 text-gray-700 px-3 py-2 rounded-r-lg rounded-b-lg rounded-tl-none">
                    {reply.message}
                  </div>

                  <CButton
                    color="link"
                    size="sm"
                    className="flex items-center mt-2 text-blue-600 hover:text-blue-800"
                    onClick={() => {}}
                    disabled
                    title="Nested replies are not supported."
                  >
                    <MessageSquare size={16} className="mr-1" />
                    Reply
                  </CButton>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Comment
