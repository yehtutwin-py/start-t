<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ContactController extends Controller
{
    /**
     * Show the public contact form.
     */
    public function showForm()
    {
        return Inertia::render('contact-us');
    }

    /**
     * Store a contact form submission.
     */
    public function submitForm(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        Contact::create($validated);

        return redirect()->route('contact.show')->with('success', 'Thank you for contacting us! We will get back to you soon.');
    }

    /**
     * Display a listing of the resource (Admin).
     */
    public function index()
    {
        $contacts = Contact::latest()->get();
        
        $totalContacts = $contacts->count();
        $newContacts = $contacts->where('status', 'new')->count();
        $readContacts = $contacts->where('status', 'read')->count();
        $repliedContacts = $contacts->where('status', 'replied')->count();

        return Inertia::render('contacts/index', [
            'contacts' => $contacts,
            'stats' => [
                'total' => $totalContacts,
                'new' => $newContacts,
                'read' => $readContacts,
                'replied' => $repliedContacts,
            ],
        ]);
    }

    /**
     * Display the specified resource (Admin).
     */
    public function show(Contact $contact)
    {
        // Mark as read if it's new
        if ($contact->status === 'new') {
            $contact->update(['status' => 'read']);
        }

        return Inertia::render('contacts/show', [
            'contact' => $contact,
        ]);
    }

    /**
     * Update the specified resource in storage (Admin).
     */
    public function update(Request $request, Contact $contact)
    {
        $validated = $request->validate([
            'status' => 'required|in:new,read,replied',
        ]);

        $contact->update($validated);

        return redirect()->route('contacts.index')->with('success', 'Contact status updated successfully.');
    }

    /**
     * Remove the specified resource from storage (Admin).
     */
    public function destroy(Contact $contact)
    {
        $contact->delete();

        return redirect()->route('contacts.index')->with('success', 'Contact deleted successfully.');
    }
}
