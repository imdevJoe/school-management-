import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api } from '@/lib/api';
import { ClassInfo } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Loader2 } from 'lucide-react';

const studentSchema = z.object({
  fullName: z.string().min(2, 'Name is required').max(100),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.enum(['Male', 'Female']),
  classId: z.string().min(1, 'Class is required'),
  guardianName: z.string().min(2, 'Guardian name is required').max(100),
  guardianPhone: z.string().min(7, 'Valid phone number required').max(20),
  address: z.string().min(3, 'Address is required').max(200),
});

type StudentFormData = z.infer<typeof studentSchema>;

export default function AddStudent() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [classes, setClasses] = useState<ClassInfo[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
  });

  useEffect(() => {
    api.getClasses().then(setClasses);
  }, []);

  const onSubmit = async (data: StudentFormData) => {
    setSubmitting(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1000));
    setSubmitting(false);
    toast({ title: 'Student added successfully' });
    navigate('/students');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/students')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Add Student</h2>
          <p className="text-sm text-muted-foreground">Student ID will be auto-generated</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input {...register('fullName')} placeholder="Enter full name" />
            {errors.fullName && <p className="text-xs text-destructive">{errors.fullName.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Date of Birth</Label>
            <Input type="date" {...register('dateOfBirth')} />
            {errors.dateOfBirth && <p className="text-xs text-destructive">{errors.dateOfBirth.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Gender</Label>
            <Select onValueChange={v => setValue('gender', v as 'Male' | 'Female')}>
              <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
              </SelectContent>
            </Select>
            {errors.gender && <p className="text-xs text-destructive">{errors.gender.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Class</Label>
            <Select onValueChange={v => setValue('classId', v)}>
              <SelectTrigger><SelectValue placeholder="Select class" /></SelectTrigger>
              <SelectContent>
                {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
            {errors.classId && <p className="text-xs text-destructive">{errors.classId.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Guardian Name</Label>
            <Input {...register('guardianName')} placeholder="Guardian's full name" />
            {errors.guardianName && <p className="text-xs text-destructive">{errors.guardianName.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Guardian Phone</Label>
            <Input {...register('guardianPhone')} placeholder="08012345678" />
            {errors.guardianPhone && <p className="text-xs text-destructive">{errors.guardianPhone.message}</p>}
          </div>
        </div>
        <div className="space-y-2">
          <Label>Address</Label>
          <Input {...register('address')} placeholder="Home address" />
          {errors.address && <p className="text-xs text-destructive">{errors.address.message}</p>}
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" disabled={submitting}>
            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Add Student
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate('/students')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
