import { Router, type Request, type Response } from "express";
import { AppDataSource } from "../data-source";
import { Menu } from "../entity/Menu";
import { authMiddleware } from "../middleware/auth.middleware";
const router = Router();
const repo = () => AppDataSource.getRepository(Menu);
const categories = ["Kopi","Non-Kopi","Makanan"];
type FieldError = {field:string;message:string};
function validate(body: Record<string, unknown>): FieldError[] {
  const errors: FieldError[] = [];
  const nama = typeof body.nama === "string" ? body.nama.trim() : "";
  const kategori = typeof body.kategori === "string" ? body.kategori : "";
  const harga = Number(body.harga), stok = Number(body.stok);
  if (!nama) errors.push({field:"nama",message:"Nama menu wajib diisi."});
  if (!categories.includes(kategori)) errors.push({field:"kategori",message:"Kategori harus Kopi, Non-Kopi, atau Makanan."});
  if (!Number.isFinite(harga) || harga <= 0) errors.push({field:"harga",message:"Harga harus lebih dari 0."});
  if (!Number.isFinite(stok) || stok < 0) errors.push({field:"stok",message:"Stok tidak boleh negatif."});
  return errors;
}
router.get("/", async (_req:Request,res:Response) => {
  try { res.json({success:true,data:await repo().find({order:{id:"ASC"}})}); }
  catch { res.status(500).json({success:false,message:"Gagal mengambil data menu."}); }
});
router.post("/",authMiddleware,async (req:Request,res:Response) => {
  const errors=validate(req.body ?? {});
  if(errors.length){res.status(400).json({success:false,message:"Data menu tidak valid.",errors});return;}
  try {
    const item=repo().create({nama:String(req.body.nama).trim(),kategori:String(req.body.kategori),harga:Number(req.body.harga),stok:Number(req.body.stok)});
    res.status(201).json({success:true,message:"Menu ditambahkan.",data:await repo().save(item)});
  } catch {res.status(500).json({success:false,message:"Gagal menyimpan menu."});}
});
router.put("/:id",authMiddleware,async (req:Request,res:Response) => {
  const id=Number(req.params.id), errors=validate(req.body ?? {});
  if(!Number.isInteger(id)||id<1){res.status(400).json({success:false,message:"ID menu tidak valid."});return;}
  if(errors.length){res.status(400).json({success:false,message:"Data menu tidak valid.",errors});return;}
  try {
    const item=await repo().findOneBy({id});
    if(!item){res.status(404).json({success:false,message:"Menu tidak ditemukan."});return;}
    Object.assign(item,{nama:String(req.body.nama).trim(),kategori:String(req.body.kategori),harga:Number(req.body.harga),stok:Number(req.body.stok)});
    res.json({success:true,message:"Menu diperbarui.",data:await repo().save(item)});
  } catch {res.status(500).json({success:false,message:"Gagal memperbarui menu."});}
});
router.delete("/:id",authMiddleware,async (req:Request,res:Response) => {
  try {
    const result=await repo().delete(Number(req.params.id));
    if(!result.affected){res.status(404).json({success:false,message:"Menu tidak ditemukan."});return;}
    res.json({success:true,message:"Menu dihapus."});
  } catch {res.status(500).json({success:false,message:"Gagal menghapus menu."});}
});
export default router;
