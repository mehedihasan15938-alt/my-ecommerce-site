
# Supabase Storage Setup Guide (ব্যানার ও প্রোডাক্টের ছবি আপলোডের জন্য)

এই গাইডটি অনুসরণ করে আপনি আপনার ওয়েবসাইটের অ্যাডমিন প্যানেল থেকে ব্যানার এবং প্রোডাক্টের ছবি Supabase-এ আপলোড করার জন্য প্রয়োজনীয় অনুমতি (Policy) সেট করতে পারবেন।

এই কাজটি না করলে আপনি ছবি আপলোড করার সময় **"You do not have permission to upload"** বা এই ধরনের একটি ইরোর দেখতে পাবেন।

---

### ধাপ ১: আপনার Supabase প্রজেক্টে যান

প্রথমে আপনার ব্রাউজারে [supabase.com](https://supabase.com) ওয়েবসাইটে গিয়ে আপনার প্রজেক্টটি খুলুন।

### ধাপ ২: SQL Editor খুলুন

বাম দিকের মেন্যু থেকে ডাটাবেস আইকনে ক্লিক করুন এবং তারপরে **SQL Editor** অপশনটি বেছে নিন।

![Supabase SQL Editor](https://storage.googleapis.com/fsm-prod-b045e7f/studio-backend-assets/ddb15392-50a8-43d9-9524-747f4807a9b0)

### ধাপ ৩: নতুন কোয়েরি (New Query) তৈরি করুন

**"+ New query"** বাটনে ক্লিক করুন।

### ধাপ ৪: ব্যানার আপলোডের জন্য পলিসি কোড কপি ও রান করুন

নিচের কোডটুকু কপি করে SQL Editor-এর মধ্যে পেস্ট করুন এবং **"RUN"** বাটনে ক্লিক করুন।

```sql
-- পলিসি ১: এই পলিসি 'banners' বালতির ছবিগুলোকে পাবলিক করে দেবে, যাতে সবাই ওয়েবসাইট থেকে ছবিগুলো দেখতে পারে।
CREATE POLICY "Public Read Access for Banners"
ON storage.objects FOR SELECT
USING ( bucket_id = 'banners' );

-- পলিসি ২: এই পলিসি শুধুমাত্র লগইন করা ব্যবহারকারীদের 'banners' বালতিতে ছবি আপলোড করার অনুমতি দেবে।
CREATE POLICY "Allow authenticated users to upload banners"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK ( bucket_id = 'banners' );
```

![Run Banner Policy](https://storage.googleapis.com/fsm-prod-b045e7f/studio-backend-assets/87413d98-8e6c-4861-a083-d9652a8b9818)

---

### ধাপ ৫: প্রোডাক্ট আপলোডের জন্য পলিসি কোড কপি ও রান করুন

আবার **"+ New query"** বাটনে ক্লিক করে একটি নতুন কোয়েরি উইন্ডো খুলুন। এবার নিচের কোডটুকু কপি করে পেস্ট করুন এবং **"RUN"** বাটনে ক্লিক করুন।

```sql
-- পলিসি ১: এই পলিসি 'products' বালতির ছবিগুলোকে পাবলিক করে দেবে, যাতে সবাই ওয়েবসাইট থেকে ছবিগুলো দেখতে পারে।
CREATE POLICY "Public Read Access for Products"
ON storage.objects FOR SELECT
USING ( bucket_id = 'products' );

-- পলিসি ২: এই পলিসি শুধুমাত্র লগইন করা ব্যবহারকারীদের 'products' বালতিতে ছবি আপলোড করার অনুমতি দেবে।
CREATE POLICY "Allow authenticated users to upload products"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK ( bucket_id = 'products' );
```

### সম্পন্ন!

এই কাজটি করার পরেই আপনার অ্যাডমিন প্যানেল থেকে ব্যানার এবং প্রোডাক্টের ছবি আপলোড করার অনুমতি চালু হয়ে যাবে এবং আপনি আর কোনো ইরোর দেখবেন না।
