import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import { useState } from "react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

export default function BlogCard({ blog, onSave, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ title: blog.title, content: blog.content });

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex items-center justify-between">
        {!editing ? (
          <>
            <h3 className="text-lg font-semibold">{blog.title}</h3>
            <div className="flex gap-2">
              <Button className="bg-slate-700 hover:bg-slate-800" onClick={()=>{setDraft({ title: blog.title, content: blog.content }); setEditing(true);}}>Edit</Button>
              <Button className="bg-red-600 hover:bg-red-700" onClick={()=>onDelete(blog._id)}>Delete</Button>
            </div>
          </>
        ) : (
          <h3 className="text-lg font-semibold">Edit Blog</h3>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {!editing ? (
          <p className="text-slate-700 whitespace-pre-wrap">{blog.content || <em>No content</em>}</p>
        ) : (
          <form onSubmit={(e)=>{e.preventDefault(); onSave(blog._id, draft); setEditing(false);}} className="space-y-2">
            <Input value={draft.title} onChange={(e)=>setDraft({...draft, title:e.target.value})} />
            <Textarea rows={5} value={draft.content} onChange={(e)=>setDraft({...draft, content:e.target.value})}/>
            <div className="flex gap-2">
              <Button type="submit" className="bg-green-600 hover:bg-green-700">Save</Button>
              <Button type="button" className="bg-slate-600 hover:bg-slate-700" onClick={()=>setEditing(false)}>Cancel</Button>
            </div>
          </form>
        )}
        <p className="text-xs text-slate-500">Updated {new Date(blog.updatedAt).toLocaleString()}</p>
      </CardContent>
    </Card>
  );
}