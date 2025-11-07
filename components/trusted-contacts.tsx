"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Plus, Trash2, User, UserPlus } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Contact {
  id: string
  name: string
  phone: string
  relationship: string
}

export function TrustedContacts({ onBack }: { onBack: () => void }) {
  const { toast } = useToast()
  const [contacts, setContacts] = useState<Contact[]>([
    { id: "1", name: "Chipo Banda", phone: "+265 996 123 456", relationship: "Sister" },
    { id: "2", name: "Thandi Moyo", phone: "+265 881 654 321", relationship: "Friend" },
    { id: "3", name: "Grace Mwale", phone: "+265 775 987 654", relationship: "Mother" },
    { id: "4", name: "Zione Phiri", phone: "+265 992 345 678", relationship: "Aunt" },
    { id: "5", name: "Busisiwe Dlamini", phone: "+265 884 567 890", relationship: "Colleague" },
  ])
  const [isAdding, setIsAdding] = useState(false)
  const [newContact, setNewContact] = useState({ name: "", phone: "", relationship: "" })

  const handleAddContact = () => {
    if (newContact.name && newContact.phone) {
      setContacts([...contacts, { ...newContact, id: Date.now().toString() }])
      setNewContact({ name: "", phone: "", relationship: "" })
      setIsAdding(false)
      toast({
        title: "Contact Added",
        description: `${newContact.name} has been added to your trusted contacts.`,
      })
    }
  }

  const handleRemoveContact = (id: string) => {
    setContacts(contacts.filter((c) => c.id !== id))
    toast({
      title: "Contact Removed",
      description: "Contact has been removed from your trusted contacts.",
    })
  }

  return (
    <div className="space-y-6 pb-24">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-foreground">Trusted Contacts</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">People who will be notified in emergencies</p>
        </div>
      </div>

      {isAdding && (
        <Card className="border-primary/30 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-primary" />
              Add New Contact
            </CardTitle>
            <CardDescription className="leading-relaxed">Enter the details of your trusted contact</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter full name"
                value={newContact.name}
                onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+265 (99) 1234-567"
                value={newContact.phone}
                onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="relationship">Relationship</Label>
              <Input
                id="relationship"
                placeholder="e.g., Sister, Friend, Partner"
                value={newContact.relationship}
                onChange={(e) => setNewContact({ ...newContact, relationship: e.target.value })}
                className="h-11"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleAddContact} className="flex-1">
                Add Contact
              </Button>
              <Button variant="outline" onClick={() => setIsAdding(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {!isAdding && (
        <Button onClick={() => setIsAdding(true)} className="w-full h-12 shadow-sm" size="lg">
          <Plus className="mr-2 h-5 w-5" />
          Add Trusted Contact
        </Button>
      )}

      <div className="space-y-3">
        {contacts.map((contact) => (
          <Card key={contact.id} className="shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-accent/10">
                <User className="h-7 w-7 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground text-base">{contact.name}</h3>
                <p className="text-sm text-muted-foreground">{contact.phone}</p>
                {contact.relationship && <p className="text-xs text-muted-foreground mt-0.5">{contact.relationship}</p>}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleRemoveContact(contact.id)}
                className="shrink-0 rounded-full hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {contacts.length === 0 && !isAdding && (
        <Card className="border-dashed border-2 shadow-sm">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <User className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-lg">No Trusted Contacts Yet</h3>
            <p className="text-sm text-muted-foreground mb-6 text-balance max-w-sm leading-relaxed">
              Add people who should be notified during emergencies. They'll receive your location and alert status.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
