import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_5_1 } from '../figures/Figures';

export default function StokesTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">微分積分学の基本定理、グリーン、ガウス、ストークスの定理は、どれも「内部の微分の積分は、境界の値の積分に等しい」という形でした。微分形式はこれを1つの式にまとめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これまで準備した外微分、積分、境界の向きは、すべてこの定理のためのものでした。3つの概念が、1本の簡潔な等式で結ばれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一般ストークスの定理</h2>

            <ContentBox type="theorem" title="Theorem 7.5-1 (ストークスの定理)">
                <p><InlineMath math="M" /> を向き付けられた <InlineMath math="n" /> 次元境界付き多様体、<InlineMath math="\omega" /> を台がコンパクトな <InlineMath math="(n-1)" />-形式とする。<InlineMath math="\partial M" /> に誘導される向きを与えると、次が成り立つ。</p>
                <BlockMath math="\int_Md\omega = \int_{\partial M}\omega" />
                <p>右辺の <InlineMath math="\omega" /> は境界への引き戻しで、<InlineMath math="\partial M" /> が空なら右辺は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正の向きのチャートに従属する1の分割で <InlineMath math="\displaystyle \omega = \sum\psi_\alpha\omega" /> と分ける。有限和で、<InlineMath math="\displaystyle \sum d(\psi_\alpha\omega) = d\omega" /> なので、<InlineMath math="\omega" /> の台が1つのチャートに含まれる場合を示せばよい。<InlineMath math="\mathbb{H}^n" /> 上で</p>
                <BlockMath math="\omega = \sum_{i=1}^nf_i\, dx^1 \wedge \cdots \widehat{dx^i} \cdots \wedge dx^n" />
                <p>と書くと、次が成り立つ。</p>
                <BlockMath math="d\omega = \sum_{i=1}^n(-1)^{i-1}\partial_if_i\, dx^1 \wedge \cdots \wedge dx^n" />
                <p>Lemma 7.3-1 を使って積分する。<InlineMath math="i < n" /> の項は、<InlineMath math="x^i" /> について先に積分すると、台のコンパクト性から <InlineMath math="0" /> である。<InlineMath math="i = n" /> の項は、<InlineMath math="\displaystyle \int_0^\infty\partial_nf_n\,dx^n = -f_n(x', 0)" /> なので</p>
                <BlockMath math="\int_{\mathbb{H}^n}d\omega = (-1)^n\int_{\mathbb{R}^{n-1}}f_n(x',0)\,dx'" />
                <p>となる。一方、境界では <InlineMath math="dx^n" /> の引き戻しが <InlineMath math="0" /> なので、<InlineMath math="\omega" /> は <InlineMath math="f_n(x',0)\,dx^1 \wedge \cdots \wedge dx^{n-1}" /> になる。Example 7.4-2 より境界の向きは標準の <InlineMath math="(-1)^n" /> 倍なので、<InlineMath math="\displaystyle \int_{\partial M}\omega" /> も同じ値である。チャートが境界に届かない場合は、両辺とも <InlineMath math="0" /> である。<InlineMath math="n = 1" /> も同じ計算である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明は、1の分割で局所的な問題に帰着し、上半空間の上で累次積分を行います。深いところでは、1変数の微積分の基本定理だけを使っています。</p>
            <p className="leading-relaxed">証明の各段階で、台がコンパクトであることが使われます。端の寄与が消えることを保証するためです。</p>

            <p className="leading-relaxed">境界がない場合の帰結を述べておきます。</p>

            <ContentBox type="corollary" title="Corollary 7.5-1 (閉多様体)">
                <p><InlineMath math="M" /> がコンパクトで境界をもたないならば、完全な <InlineMath math="n" />-形式の積分は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \int_Md\omega" /> は、右辺の境界が空なので <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">境界のないコンパクト多様体で完全形式の積分が消えることは、次章でコホモロジーが <InlineMath math="0" /> でないことを示すときの主な手段になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">古典的な積分定理</h2>
            <p className="leading-relaxed">ベクトル解析の古典的な定理は、次元と形式を選ぶと現れます。</p>

            <ContentBox type="example" title="Example 7.5-1 (基本定理とグリーンの定理)">
                <p><InlineMath math="M = [a,b]" />、<InlineMath math="\omega = f" /> では <InlineMath math="\displaystyle \int_a^bf' = f(b) - f(a)" /> である。<InlineMath math="M" /> が平面の領域で <InlineMath math="\omega = P\,dx + Q\,dy" /> なら</p>
                <BlockMath math="\int_M(Q_x - P_y)\,dx\,dy = \int_{\partial M}P\,dx + Q\,dy" />
                <p>で、境界は領域を左に見る向きにたどる。これがグリーンの定理である。</p>
            </ContentBox>

            <Figure label="Figure 7.5-1" caption={<>基本定理とグリーンの定理。</>}>
                <Fig7_5_1 />
            </Figure>

            <p className="leading-relaxed">古典的な定理では、定理ごとに別々の演算と別々の証明がありました。形式の言葉では、次数が違うだけの同じ主張です。</p>
            <p className="leading-relaxed">3次元の回転の定理は、曲面とその縁の曲線に適用した場合にあたります。ガウスの定理は、立体とその表面に適用した場合です。どちらも、次元と次数を指定するだけで得られます。覚える公式は1つで足ります。</p>

            <p className="leading-relaxed">つぎに、ガウスの定理と回転の定理を見ます。</p>

            <ContentBox type="example" title="Example 7.5-2 (ガウスの定理と回転の定理)">
                <p><InlineMath math="\omega = F_1\,dy \wedge dz + F_2\,dz \wedge dx + F_3\,dx \wedge dy" /> では <InlineMath math="d\omega = (\mathrm{div}\,F)\,dx \wedge dy \wedge dz" /> である。曲面を <InlineMath math="r(u,v)" /> で表すと、<InlineMath math="r^*\omega = F \cdot (r_u \times r_v)\,du \wedge dv" /> となり、右辺は流束である。よって発散定理を得る。曲面 <InlineMath math="M" /> 上で <InlineMath math="\omega = F \cdot dr" /> とすると、Example 6.3-1 より <InlineMath math="d\omega" /> は回転の流束の形式で、3次元のストークスの定理を得る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-3 (球面の面積)">
                <p><InlineMath math="\omega_0 = x\,dy \wedge dz + y\,dz \wedge dx + z\,dx \wedge dy" /> の外微分は <InlineMath math="3\,dx \wedge dy \wedge dz" /> である。単位球 <InlineMath math="B" /> に定理を使うと</p>
                <BlockMath math="\int_{S^2}\omega_0 = 3\,\mathrm{vol}(B) = 4\pi" />
                <p>となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="境界作用素との双対性">
                <p>定理は、形式と図形の「内積」<InlineMath math="\displaystyle \langle\omega, M\rangle = \int_M\omega" /> を考えると、<InlineMath math="\langle d\omega, M\rangle = \langle\omega, \partial M\rangle" /> と書けます。外微分と境界をとる操作が、互いに双対になっています。この見方は §8.5 のド・ラームの定理につながります。</p>
            </ContentBox>
            <p className="leading-relaxed">ストークスの定理は、局所的な微分の情報と、大域的な積分の量を結びます。次章では、この結びつきを使って、空間の形を調べます。</p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一般ストークスの定理は <InlineMath math="\displaystyle \int_Md\omega = \int_{\partial M}\omega" /> である（Theorem 7.5-1）。</li>
                    <li>閉多様体では、完全形式の積分は <InlineMath math="0" /> である（Corollary 7.5-1）。</li>
                    <li>ベクトル解析の積分定理は、すべてこの定理の特別な場合である（Example 7.5-1、Example 7.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
