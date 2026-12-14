import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FluxIntegrals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §5.3 のスカラー場の面積分は、曲面の表裏によりませんでした。本節では、流体が曲面を通り抜ける量のように、曲面のどちら側からどちら側へ通るかを区別する積分を定義します。そのために、まず曲面に表裏の向きを定めます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">向きつき曲面</h2>

            <p className="leading-relaxed">水の流れの中に網を置くと、単位時間に網を通る水の量は、流れの速さだけでなく、網の向きにもよります。流れに正対していれば多く通り、流れに平行ならば通りません。通る量を決めるのは、速度の法線方向の成分です。</p>

            <p>
                曲面の向きとは、表側を指す法線ベクトルを連続的に選ぶことです。
            </p>

            <ContentBox type="definition" title="Definition 5.4-1 (向きつき曲面)">
                <p>曲面 <InlineMath math="S" /> の正則な点全体で定義された連続な単位法線ベクトル場 <InlineMath math="\mathbf{n}" /> を1つ選んだものを、<b>向きつき曲面（oriented surface）</b>という。<InlineMath math="\mathbf{n}" /> の指す側を表とする。正則曲面 <InlineMath math="\mathbf{r}" /> では、<InlineMath math="\mathbf{n} = \mathbf{N}/|\mathbf{N}|" /> と <InlineMath math="\mathbf{n} = -\mathbf{N}/|\mathbf{N}|" /> の2通りの向きがある。立体を囲む閉曲面では、立体の外側を向く<b>外向き法線（outward normal）</b>を選ぶのが慣例である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (球面とグラフの向き)">
                <p>(1) 半径 <InlineMath math="R" /> の球面では、Example 5.1-1 より <InlineMath math="\mathbf{N}/|\mathbf{N}| = \hat{\mathbf{e}}_r = \mathbf{r}/R" /> であり、これは外向きの単位法線である。</p>
                <p className="mt-2">(2) グラフ <InlineMath math="z = f(x, y)" /> では <InlineMath math="\mathbf{N} = (-f_x, -f_y, 1)" /> の第3成分が正なので、<InlineMath math="\mathbf{n} = \mathbf{N}/\sqrt{1 + f_x^2 + f_y^2}" /> は上向きである。これを<b>上向きの向き</b>という。</p>

            </ContentBox>

            <p>
                すべての曲面に向きが定められるわけではありません。
            </p>

            <ContentBox type="remark" title="向きづけ不可能な曲面">
                <p>長方形の帯を1回ひねって両端を貼り合わせたメビウスの帯では、法線ベクトルを連続的に動かしながら帯を一周すると、元の点で逆向きになって戻ってきます。したがって連続な単位法線ベクトル場を選ぶことができません。このような曲面を向きづけ不可能といいます。メビウスの帯には表裏の区別がないので、流束を定義できません。本トピックでは、向きづけ可能な曲面だけを扱います。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">向きを定めるには、法線の向きが曲面の上で急に反転しないことが大切です。球面のような閉曲面では、ふつう外向きを正の向きに選びます。グラフの曲面では、上向きか下向きかを指定します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">流束の定義と計算</h2>

            <p>
                向きつき曲面を通るベクトル場の量を、法線成分の面積分として定義します。
            </p>

            <ContentBox type="definition" title="Definition 5.4-2 (流束)">
                <p><InlineMath math="S" /> を単位法線 <InlineMath math="\mathbf{n}" /> で向きづけられた曲面、<InlineMath math="\mathbf{F}" /> を <InlineMath math="S" /> を含む集合上の連続なベクトル場とする。</p>
                <BlockMath math="\iint_S \mathbf{F} \cdot d\mathbf{S} = \iint_S \mathbf{F} \cdot \mathbf{n}\,dS" />
                <p className="mt-2">を <InlineMath math="\mathbf{F}" /> の <InlineMath math="S" /> を通る<b>流束（flux）</b>または<b>ベクトル場の面積分</b>という。右辺はスカラー場 <InlineMath math="\mathbf{F} \cdot \mathbf{n}" /> の面積分であり、記号 <InlineMath math="d\mathbf{S} = \mathbf{n}\,dS" /> を<b>ベクトル面積要素</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (一様な流れの流束)">
                <p>一様な流れ <InlineMath math="\mathbf{F} = (0, 0, 1)" /> が、<InlineMath math="xy" /> 平面上の単位円板 <InlineMath math="S" /> を上向き（<InlineMath math="\mathbf{n} = \mathbf{e}_3" />）に通る流束は、<InlineMath math="\mathbf{F} \cdot \mathbf{n} = 1" /> より <InlineMath math="\displaystyle \iint_S 1\,dS = \pi" /> である。</p>

            </ContentBox>

            <p className="leading-relaxed">同じように考えると、上向きに向きづけたグラフの曲面を通る一様な流れ <InlineMath math="(0, 0, 1)" /> の流束は、<InlineMath math="xy" /> 平面に射影した領域の面積になります。曲面がどれだけ起伏していても、値は変わりません。</p>

            <p>
                実際の計算では、単位法線を求めずにパラメータ表示から直接計算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (流束のパラメータ表示)">
                <p><InlineMath math="\mathbf{r} : D \to \mathbb{R}^3" /> を正則曲面とする。</p>
                <p className="mt-2">(1) <InlineMath math="S" /> を <InlineMath math="\mathbf{n} = \mathbf{N}/|\mathbf{N}|" /> で向きづけると</p>
                <BlockMath math="\iint_S \mathbf{F} \cdot d\mathbf{S} = \iint_D \mathbf{F}(\mathbf{r}(u, v)) \cdot (\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv" />
                <p className="mt-2">が成り立つ。</p>
                <p className="mt-2">(2) 逆の向き <InlineMath math="-\mathbf{n}" /> で向きづけると、流束は <InlineMath math="-1" /> 倍になる。</p>
                <p className="mt-2">(3) グラフ <InlineMath math="z = f(x, y)" />（<InlineMath math="(x, y) \in D" />）を上向きに向きづけると</p>
                <BlockMath math="\iint_S \mathbf{F} \cdot d\mathbf{S} = \iint_D \left(-F_1 f_x - F_2 f_y + F_3\right)dx\,dy" />
                <p className="mt-2">である。ただし <InlineMath math="F_i" /> は点 <InlineMath math="(x, y, f(x, y))" /> での値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\mathbf{n}\,dS = (\mathbf{N}/|\mathbf{N}|)\,|\mathbf{N}|\,du\,dv = \mathbf{N}\,du\,dv" /> なので、<InlineMath math="\mathbf{F} \cdot \mathbf{n}\,dS = \mathbf{F} \cdot (\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="(-\mathbf{n}) \cdot \mathbf{F} = -\mathbf{n} \cdot \mathbf{F}" /> であり、面積分は被積分関数について線形である。</p>
                <p className="mt-2">(3) (1) で <InlineMath math="\mathbf{r}_x \times \mathbf{r}_y = (-f_x, -f_y, 1)" />（Example 5.1-2）を代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                球面と放物面で計算します。
            </p>

            <ContentBox type="example" title="Example 5.4-3 (球面を通る放射状の場の流束)">
                <p><InlineMath math="\mathbf{F} = (x, y, z)" /> が半径 <InlineMath math="R" /> の球面を外向きに通る流束を求める。球面上では <InlineMath math="\mathbf{F} = R\hat{\mathbf{e}}_r" />、<InlineMath math="\mathbf{r}_\phi \times \mathbf{r}_\theta = R^2\sin\phi\,\hat{\mathbf{e}}_r" /> なので、被積分関数は <InlineMath math="R^3\sin\phi" /> であり</p>
                <BlockMath math="\iint_S \mathbf{F} \cdot d\mathbf{S} = \int_0^{2\pi}\int_0^\pi R^3\sin\phi\,d\phi\,d\theta = 4\pi R^3" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.4-4 (放物面を通る流束)">
                <p><InlineMath math="\mathbf{F} = (x, y, 0)" /> が放物面 <InlineMath math="z = x^2 + y^2" />（<InlineMath math="x^2 + y^2 \le 1" />）を上向きに通る流束を求める。Proposition 5.4-1 (3) より、被積分関数は <InlineMath math="-x \cdot 2x - y \cdot 2y + 0 = -2(x^2 + y^2)" /> である。極座標で</p>
                <BlockMath math="\int_0^{2\pi}\int_0^1 (-2\rho^2)\,\rho\,d\rho\,d\theta = -2 \cdot \frac{1}{4} \cdot 2\pi = -\pi" />
                <p className="mt-2">である。<InlineMath math="\mathbf{F}" /> は水平に外へ向かう場であり、放物面の上向き法線は内側に傾いているので、流束は負になる。</p>

            </ContentBox>

            <p>
                流束は、物理学では様々な名前で現れます。
            </p>

            <ContentBox type="remark" title="流束の物理的な意味">
                <p><InlineMath math="\mathbf{v}" /> を流体の速度場とすると、<InlineMath math="\mathbf{v} \cdot \mathbf{n}\,dS" /> は単位時間に面積要素 <InlineMath math="dS" /> を表側へ通り抜ける流体の体積です。したがって流束 <InlineMath math="\displaystyle \iint_S \mathbf{v} \cdot d\mathbf{S}" /> は、単位時間に曲面を通過する流体の体積を表します。密度 <InlineMath math="\rho" /> を掛けた <InlineMath math="\rho\mathbf{v}" /> の流束は、通過する質量です。電磁気学では、電場 <InlineMath math="\mathbf{E}" /> の流束を電束、磁場 <InlineMath math="\mathbf{B}" /> の流束を磁束と呼びます。</p>

            </ContentBox>

            <p className="leading-relaxed">向きを逆にすると、流束の符号が変わります。計算の最初に、どちらの側を表とするかを確認してください。次章の発散定理では、閉曲面の外側を表とします。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>向きつき曲面とは連続な単位法線ベクトル場を選んだ曲面であり、閉曲面では外向きを正とする。メビウスの帯のように向きづけ不可能な曲面もある。</li>
                    <li>流束は <InlineMath math="\displaystyle \iint_S \mathbf{F} \cdot d\mathbf{S} = \iint_S \mathbf{F} \cdot \mathbf{n}\,dS = \iint_D \mathbf{F}(\mathbf{r}) \cdot (\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv" /> で計算でき、向きを逆にすると符号が反転する。</li>
                    <li>グラフを上向きに通る流束は <InlineMath math="\displaystyle \iint_D (-F_1 f_x - F_2 f_y + F_3)\,dx\,dy" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
