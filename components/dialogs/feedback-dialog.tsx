'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Star } from 'lucide-react';
import { useFunctionalButtons } from '@/hooks/use-functional-buttons';

interface FeedbackDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  recipientId?: string;
  recipientName?: string;
}

export function FeedbackDialog({ 
  open, 
  onOpenChange, 
  recipientId, 
  recipientName 
}: FeedbackDialogProps) {
  const { handleSubmitFeedback, loading } = useFunctionalButtons();
  const [formData, setFormData] = useState({
    type: '',
    category: '',
    message: '',
    rating: 0
  });

  const handleRatingClick = (rating: number) => {
    setFormData(prev => ({ ...prev, rating }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.type || !formData.category || !formData.message || !recipientId) {
      return;
    }

    await handleSubmitFeedback({
      from_employee_id: 'emp-001', // In real app, this would be current user ID
      to_employee_id: recipientId,
      type: formData.type,
      category: formData.category,
      message: formData.message,
      rating: formData.rating || undefined
    });

    // Reset form
    setFormData({
      type: '',
      category: '',
      message: '',
      rating: 0
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Give Feedback</DialogTitle>
          <DialogDescription>
            Provide feedback for {recipientName || 'the team member'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="type">Feedback Type</Label>
            <Select onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select feedback type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="peer">Peer Feedback</SelectItem>
                <SelectItem value="performance">Performance Review</SelectItem>
                <SelectItem value="project">Project Feedback</SelectItem>
                <SelectItem value="recognition">Recognition</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Technical Skills">Technical Skills</SelectItem>
                <SelectItem value="Communication">Communication</SelectItem>
                <SelectItem value="Leadership">Leadership</SelectItem>
                <SelectItem value="Collaboration">Collaboration</SelectItem>
                <SelectItem value="Problem Solving">Problem Solving</SelectItem>
                <SelectItem value="Innovation">Innovation</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Rating (Optional)</Label>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => handleRatingClick(rating)}
                  className="p-1"
                >
                  <Star
                    className={`w-6 h-6 ${
                      rating <= formData.rating
                        ? 'text-yellow-500 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Feedback Message</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Provide specific, constructive feedback..."
              rows={5}
              required
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading['submit-feedback']}
              className="bg-gradient-to-r from-blue-600 to-teal-600"
            >
              {loading['submit-feedback'] ? 'Submitting...' : 'Submit Feedback'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}