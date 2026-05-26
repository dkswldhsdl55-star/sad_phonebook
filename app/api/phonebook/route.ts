import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("phonebook")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, phone } = body;

  if (!name || !phone) {
    return NextResponse.json(
      { error: "이름과 전화번호를 모두 입력해주세요." },
      { status: 400 }
    );
  }

  if (!/^[\d\-]+$/.test(phone)) {
    return NextResponse.json(
      { error: "전화번호는 숫자와 하이픈(-)만 입력 가능합니다." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("phonebook")
    .insert({ name: name.trim(), phone: phone.trim() })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
