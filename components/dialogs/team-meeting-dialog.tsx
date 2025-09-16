'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useFunctionalButtons } from '@/hooks/use-functional-buttons';

interface TeamMeetingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TeamMeetingDialog({ open, onOpenChange }: TeamMeetingDialogProps) {
  const { handleScheduleTeamMeeting, loading } = useFunctionalButtons();
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    duration: '60',
    agenda: '',
    attendees: [] as string[]
  });

  const teamMembers = [
    { id: 'emp-001', name: 'Sarah Johnson', role: 'Senior Software Engineer' },
    { id: 'emp-002', name: 'Alex Chen', role: 'Full Stack Developer' },
    { id: 'emp-003', name: 'Maria Rodriguez', role: 'UI/UX Designer' },
    { id: 'emp-004', name: 'David Kim', role: 'DevOps Engineer' },
    { id: 'emp-005', name: 'Emily Zhang', role: 'QA Engineer' }
  ];

  const handleAttendeeChange = (memberId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      attendees: checked 
        ? [...prev.attendees, memberId]
        : prev.attendees.filter(id => id !== memberId)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.date || !formData.time) {
      return;
    }

    await handleScheduleTeamMeeting({
      title: formData.title,
      date: formData.date,
      time: formData.time,
      attendees: formData.attendees,
      agenda: formData.agenda
    });

    // Reset form
    setFormData({
      title: '',
      date: '',
      time: '',
      duration: '60',
      agenda: '',
      attendees: []
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Schedule Team Meeting</DialogTitle>
          <DialogDescription>
            Schedule a meeting with your team members
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Meeting Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="e.g., Weekly Team Standup"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Duration (minutes)</Label>
            <Input
              id="duration"
              type="number"
              value={formData.duration}
              onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
              placeholder="60"
            />
          </div>

          <div className="space-y-2">
            <Label>Attendees</Label>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={member.id}
                    checked={formData.attendees.includes(member.id)}
                    onCheckedChange={(checked) => handleAttendeeChange(member.id, checked as boolean)}
                  />
                  <Label htmlFor={member.id} className="text-sm">
                    {member.name} - {member.role}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="agenda">Agenda (Optional)</Label>
            <Textarea
              id="agenda"
              value={formData.agenda}
              onChange={(e) => setFormData(prev => ({ ...prev, agenda: e.target.value }))}
              placeholder="Meeting agenda and topics to discuss..."
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading['schedule-meeting']}
              className="bg-gradient-to-r from-blue-600 to-teal-600"
            >
              {loading['schedule-meeting'] ? 'Scheduling...' : 'Schedule Meeting'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}