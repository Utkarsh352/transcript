"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { ChevronDown, Copy, Send, FileText, BarChart3, List, CheckSquare } from "lucide-react"

interface TranscriptEntry {
  id: string
  timestamp: string
  speaker: string
  speakerInitials: string
  speakerColor: string
  text: string
}

const transcriptData: TranscriptEntry[] = [
  {
    id: "1",
    timestamp: "01:03",
    speaker: "Kavi Suri",
    speakerInitials: "KS",
    speakerColor: "bg-orange-500",
    text: "Global search."
  },
  {
    id: "2",
    timestamp: "01:25",
    speaker: "Rishabh Chawla",
    speakerInitials: "RC",
    speakerColor: "bg-gray-600",
    text: "Main keh raha hu recent artifacts yahin pe dikh jaayen. Ki last five artifacts jo maine banaye, mere ko yahin pe dikh gaye, ki turant yahin se pick kiya maine, share kar diya."
  },
  {
    id: "3",
    timestamp: "01:36",
    speaker: "Speaker 3",
    speakerInitials: "S3",
    speakerColor: "bg-gray-500",
    text: "This needs to be thought upon."
  },
  {
    id: "4",
    timestamp: "00:00",
    speaker: "Rishabh Chawla",
    speakerInitials: "RC",
    speakerColor: "bg-gray-600",
    text: "Upcoming meetings ke isliye main aage start bana diya, ki upcoming meetings ki zarurat kya hai?"
  },
  {
    id: "5",
    timestamp: "01:03",
    speaker: "Kavi Suri",
    speakerInitials: "KS",
    speakerColor: "bg-orange-500",
    text: "Global search."
  },
  {
    id: "6",
    timestamp: "01:25",
    speaker: "Rishabh Chawla",
    speakerInitials: "RC",
    speakerColor: "bg-gray-600",
    text: "Main keh raha hu recent artifacts yahin pe dikh jaayen. Ki last five artifacts jo maine banaye, mere ko yahin pe dikh gaye, ki turant yahin se pick kiya maine, share kar diya."
  },
  {
    id: "7",
    timestamp: "01:36",
    speaker: "Ishan Kumar",
    speakerInitials: "IK",
    speakerColor: "bg-gray-500",
    text: "This needs to be thought upon."
  },
]

export default function Home() {
  const [inputValue, setInputValue] = useState("")

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0a] text-gray-100">
      {/* Header Tabs */}
      <div className="border-b border-gray-800">
        <Tabs defaultValue="transcript" className="w-full">
          <div className="px-4 pt-3">
            <TabsList className="bg-transparent border-b border-transparent h-auto p-0 space-x-6">
              <TabsTrigger
                value="private-notes"
                className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-gray-400 rounded-none px-0 pb-2"
              >
                <FileText className="w-4 h-4 mr-2" />
                Private Notes
              </TabsTrigger>
              <TabsTrigger
                value="summary"
                className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-gray-400 rounded-none px-0 pb-2"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Summary
              </TabsTrigger>
              <TabsTrigger
                value="transcript"
                className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-white rounded-none px-0 pb-2"
              >
                <List className="w-4 h-4 mr-2" />
                Transcript
              </TabsTrigger>
              <TabsTrigger
                value="todo"
                className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-gray-400 rounded-none px-0 pb-2"
              >
                <CheckSquare className="w-4 h-4 mr-2" />
                Todo
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Controls */}
          <div className="px-4 py-3 flex items-center gap-3 text-sm border-t border-gray-800">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 px-3 text-gray-400 hover:text-gray-200 hover:bg-gray-800">
                  All speakers
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="bg-gray-900 border-gray-700">
                <DropdownMenuItem className="text-gray-200">All speakers</DropdownMenuItem>
                <DropdownMenuItem className="text-gray-200">Kavi Suri</DropdownMenuItem>
                <DropdownMenuItem className="text-gray-200">Rishabh Chawla</DropdownMenuItem>
                <DropdownMenuItem className="text-gray-200">Ishan Kumar</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 px-3 text-gray-400 hover:text-gray-200 hover:bg-gray-800">
                  English (US)
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="bg-gray-900 border-gray-700">
                <DropdownMenuItem className="text-gray-200">English (US)</DropdownMenuItem>
                <DropdownMenuItem className="text-gray-200">English (UK)</DropdownMenuItem>
                <DropdownMenuItem className="text-gray-200">Hindi</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" className="h-8 px-3 ml-auto text-gray-400 hover:text-gray-200 hover:bg-gray-800">
              <Copy className="mr-2 h-4 w-4" />
              Copy Transcript
            </Button>
          </div>

          <TabsContent value="transcript" className="m-0 flex-1 overflow-hidden">
            {/* Transcript Content */}
            <div className="h-[calc(100vh-260px)] overflow-y-auto px-4 py-4 space-y-4">
              {transcriptData.map((entry) => (
                <div key={entry.id} className="flex gap-3">
                  <div className="flex-shrink-0">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className={`${entry.speakerColor} text-white text-xs font-medium`}>
                        {entry.speakerInitials}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-gray-200">{entry.timestamp}</span>
                      <span className="text-sm text-gray-400">{entry.speaker}</span>
                      <ChevronDown className="h-3 w-3 text-gray-500" />
                    </div>
                    <p className="text-sm text-gray-300 leading-relaxed">{entry.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="private-notes" className="m-0 px-4 py-8">
            <p className="text-gray-400 text-center">No private notes yet</p>
          </TabsContent>

          <TabsContent value="summary" className="m-0 px-4 py-8">
            <p className="text-gray-400 text-center">Summary will appear here</p>
          </TabsContent>

          <TabsContent value="todo" className="m-0 px-4 py-8">
            <p className="text-gray-400 text-center">No todos yet</p>
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom Input Bar */}
      <div className="border-t border-gray-800 p-4 mt-auto">
        <div className="flex items-center gap-2 max-w-4xl mx-auto">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What were the decisions from the product review?"
            className="flex-1 bg-gray-900 border-gray-700 text-gray-200 placeholder:text-gray-500 focus-visible:ring-purple-500"
          />
          <Button
            size="icon"
            className="bg-purple-600 hover:bg-purple-700 h-9 w-9 rounded-full"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
