
# Supabase Storage Setup Guide (শুধুমাত্র অ্যাডমিনের জন্য)

এই গাইডটি অনুসরণ করে আপনি আপনার ওয়েবসাইটের অ্যাডমিন প্যানেল থেকে শুধুমাত্র অ্যাডমিন হিসেবে ব্যানার এবং প্রোডাক্টের ছবি Supabase-এ আপলোড করার জন্য প্রয়োজনীয় এবং সুরক্ষিত অনুমতি (Policy) সেট করতে পারবেন।

এই কাজটি না করলে আপনি অ্যাডমিন হিসেবেও ছবি আপলোড করার সময় **"You do not have permission to upload"** বা এই ধরনের একটি ইরোর দেখতে পাবেন।

---

### ধাপ ১: আপনার Supabase প্রজেক্টে যান

প্রথমে আপনার ব্রাউজারে [supabase.com](https://supabase.com) ওয়েবসাইটে গিয়ে আপনার প্রজেক্টটি খুলুন।

### ধাপ ২: SQL Editor খুলুন

বাম দিকের মেন্যু থেকে ডাটাবেস আইকনে ক্লিক করুন এবং তারপরে **SQL Editor** অপশনটি বেছে নিন।

![Supabase SQL Editor](https://storage.googleapis.com/fsm-prod-b045e7f/studio-backend-assets/ddb15392-50a8-43d9-9524-747f4807a9b0)

### ধাপ ৩: নতুন কোয়েরি (New Query) তৈরি করুন

**"+ New query"** বাটনে ক্লিক করুন।

### ধাপ ৪: ব্যানার আপলোডের জন্য সুরক্ষিত পলিসি কোড কপি ও রান করুন

নিচের কোডটুকু কপি করে SQL Editor-এর মধ্যে পেস্ট করুন এবং **"RUN"** বাটনে ক্লিক করুন।

```sql
-- আগের পলিসি মুছে ফেলার জন্য (যদি আগে তৈরি করে থাকেন)
DROP POLICY IF EXISTS "Allow authenticated users to upload banners" ON storage.objects;
DROP POLICY IF EXISTS "Public Read Access for Banners" ON storage.objects;

-- পলিসি ১: এই পলিসি 'banners' বালতির ছবিগুলোকে পাবলিক করে দেবে, যাতে সবাই ওয়েবসাইট থেকে ছবিগুলো দেখতে পারে।
CREATE POLICY "Public Read Access for Banners"
ON storage.objects FOR SELECT
USING ( bucket_id = 'banners' );

-- পলিসি ২: এই পলিসি শুধুমাত্র আপনার নির্দিষ্ট অ্যাডমিন ইমেইলকে 'banners' বালতিতে ছবি আপলোড করার অনুমতি দেবে।
CREATE POLICY "Allow ONLY ADMIN to upload banners"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'banners' AND
  auth.email() = 'mehedihasan15939@gmail.com'
);
```

![Run Banner Policy](https://storage.googleapis.com/fsm-prod-b045e7f/studio-backend-assets/87413d98-8e6c-4861-a083-d9652a8b9818)

---

### ধাপ ৫: প্রোডাক্ট আপলোডের জন্য সুরক্ষিত পলিসি কোড কপি ও রান করুন

আবার **"+ New query"** বাটনে ক্লিক করে একটি নতুন কোয়েরি উইন্ডো খুলুন। এবার নিচের কোডটুকু কপি করে পেস্ট করুন এবং **"RUN"** বাটনে ক্লিক করুন।

```sql
-- আগের পলিসি মুছে ফেলার জন্য (যদি আগে তৈরি করে থাকেন)
DROP POLICY IF EXISTS "Allow authenticated users to upload products" ON storage.objects;
DROP POLICY IF EXISTS "Public Read Access for Products" ON storage.objects;

-- পলিসি ১: এই পলিসি 'products' বালতির ছবিগুলোকে পাবলিক করে দেবে, যাতে সবাই ওয়েবসাইট থেকে ছবিগুলো দেখতে পারে।
CREATE POLICY "Public Read Access for Products"
ON storage.objects FOR SELECT
USING ( bucket_id = 'products' );

-- পলিসি ২: এই পলিসি শুধুমাত্র আপনার নির্দিষ্ট অ্যাডমিন ইমেইলকে 'products' বালতিতে ছবি আপলোড করার অনুমতি দেবে।
CREATE POLICY "Allow ONLY ADMIN to upload products"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'products' AND
  auth.email() = 'mehedihasan15939@gmail.com'
);
```

### সম্পন্ন!

এই কাজটি করার পরেই আপনার অ্যাডমিন প্যানেল থেকে শুধুমাত্র আপনিই (যখন `mehedihasan15939@gmail.com` দিয়ে লগইন করা থাকবে) ব্যানার এবং প্রোডাক্টের ছবি আপলোড করতে পারবেন। এটি আপনার অ্যাপ্লিকেশনকে অনেক বেশি সুরক্ষিত করবে।
