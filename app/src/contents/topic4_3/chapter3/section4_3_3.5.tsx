import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DiscriminantAndJInvariant() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="g_2, g_3" /> は格子を決定しますが、相似な格子では値が変わります。相似で変わらない量を作ると、格子の形、つまり複素トーラスの同型類を1つの数で表せます。</p>

            <p className="leading-relaxed">はじめに3次式の根が重ならないことを数で表し、次にそれを使って不変量を定義し、最後に相似の判定に使えることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2つの格子が相似であれば、対応するトーラスは同型です。そこで、相似な格子では同じ値をとる数を作れば、トーラスを区別する手がかりになります。不変量の重さを打ち消し合わせるのが方針です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">判別式</h2>

            <ContentBox type="definition" title="Definition 3.5-1 (判別式)">
                <p>次の数を格子 <InlineMath math="\Lambda" /> の<b>判別式（discriminant）</b>という。</p>
                <BlockMath math="\Delta = g_2^3 - 27g_3^2" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (対称な格子)">
                <p>正方格子では <InlineMath math="g_3 = 0" /> なので <InlineMath math="\Delta = g_2^3" />、六角格子では <InlineMath math="g_2 = 0" /> なので <InlineMath math="\Delta = -27g_3^2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">この組み合わせは、3次式の根が重ならないことを表しています。</p>

            <p className="leading-relaxed">3次式が重根をもつと、対応する曲線は自分自身と交わったり、とがった点をもったりします。格子から作った曲線では、そのようなことが起こらないことを示します。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (判別式は消えない)">
                <p>次の等式が成り立ち、とくに <InlineMath math="\Delta \ne 0" /> である。</p>
                <BlockMath math="\Delta = 16\,(e_1 - e_2)^2(e_2 - e_3)^2(e_3 - e_1)^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>モニックな3次式 <InlineMath math="f(x) = x^3 + px + q" /> の根を <InlineMath math="r_i" /> とすると、差の積の2乗は <InlineMath math="-f'(r_1)f'(r_2)f'(r_3)" /> に等しい。<InlineMath math="\displaystyle \sum r_i = 0" />、<InlineMath math="\displaystyle \sum_{i<j} r_ir_j = p" />、<InlineMath math="r_1r_2r_3 = -q" /> を使って <InlineMath math="\displaystyle \prod(3r_i^2 + p)" /> を展開すると、差の積の2乗は <InlineMath math="-4p^3 - 27q^2" /> となる。<InlineMath math="p = -g_2/4" />、<InlineMath math="q = -g_3/4" /> を代入すると <InlineMath math="(g_2^3 - 27g_3^2)/16" /> となる。Corollary 3.4-1 より根は <InlineMath math="e_j" /> で、Theorem 3.2-2 より相異なる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに、どの格子でも <InlineMath math="g_2, g_3" /> が同時に <InlineMath math="0" /> になることはありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">判別式が <InlineMath math="0" /> にならないことが確かめられたので、安心して分母に使うことができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="j" /> 不変量</h2>

            <ContentBox type="definition" title={<span>Definition 3.5-2 (<InlineMath math="j" /> 不変量)</span>}>
                <p>次の数を格子 <InlineMath math="\Lambda" /> の<b><InlineMath math="j" /> 不変量</b>という。</p>
                <BlockMath math="j(\Lambda) = \frac{1728\,g_2^3}{\Delta}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-2 (特別な値)">
                <p>正方格子では <InlineMath math="\Delta = g_2^3" /> より <InlineMath math="j = 1728" /> である。六角格子では <InlineMath math="g_2 = 0" /> より <InlineMath math="j = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">分子と分母の重さが等しいので、<InlineMath math="j" /> は相似で変わりません。逆も成り立ちます。</p>

            <p className="leading-relaxed">この定理により、複素トーラスの分類は、1つの複素数の値で表されることになります。代数的な不変量が、幾何学的な形を完全に区別するのです。</p>

            <ContentBox type="theorem" title={<span>Theorem 3.5-1 (<InlineMath math="j" /> による相似の判定)</span>}>
                <p>格子 <InlineMath math="\Lambda_1, \Lambda_2" /> が相似であることと、<InlineMath math="j(\Lambda_1) = j(\Lambda_2)" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は Proposition 3.3-1 より、<InlineMath math="g_2^3" /> と <InlineMath math="\Delta" /> がともに <InlineMath math="\alpha^{-12}" /> 倍されることによる。十分性を示す。<InlineMath math="g_2(\alpha\Lambda_1) = g_2(\Lambda_2)" />、<InlineMath math="g_3(\alpha\Lambda_1) = g_3(\Lambda_2)" /> となる <InlineMath math="\alpha" /> を作る。<InlineMath math="j = 0" /> なら <InlineMath math="g_2 = 0" /> なので <InlineMath math="g_3" /> だけを <InlineMath math="\alpha^{-6}" /> で合わせる。<InlineMath math="j = 1728" /> なら <InlineMath math="g_3 = 0" /> なので <InlineMath math="g_2" /> だけを <InlineMath math="\alpha^{-4}" /> で合わせる。それ以外では <InlineMath math="A = g_2(\Lambda_2)/g_2(\Lambda_1)" />、<InlineMath math="B = g_3(\Lambda_2)/g_3(\Lambda_1)" /> とおくと、<InlineMath math="j" /> の一致より <InlineMath math="A^3 = B^2" /> である。<InlineMath math="\alpha^{-2} = B/A" /> とすれば <InlineMath math="\alpha^{-4} = A" />、<InlineMath math="\alpha^{-6} = B" /> となる。</p>
                <p>すると Corollary 3.4-2 より <InlineMath math="\wp(z; \alpha\Lambda_1)" /> と <InlineMath math="\wp(z; \Lambda_2)" /> のローラン係数がすべて一致する。2つの関数は等しく、極の集合である格子も一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">Corollary 2.2-1 と合わせると、<InlineMath math="j" /> は複素トーラスの同型類を区別する量です。</p>

            <p className="leading-relaxed">長方形の格子は、横と縦の比という1つの実数で形が決まります。このとき不変量の値がどうなるかを見ると、抽象的な定理の内容が具体的につかめます。</p>

            <ContentBox type="example" title="Example 3.5-3 (長方形の格子)">
                <p><InlineMath math="\Lambda = \mathbb{Z} + it\mathbb{Z}" />（<InlineMath math="t > 0" />）では <InlineMath math="e_j" /> はすべて実数で <InlineMath math="\Delta > 0" />、<InlineMath math="g_2 > 0" /> なので <InlineMath math="j \ge 1728" /> となる。<InlineMath math="t = 1" /> が正方格子で、最小値 <InlineMath math="1728" /> を与える。<InlineMath math="t \to \infty" /> で <InlineMath math="j \to \infty" /> となることは第8章で確認する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="1728 という係数">
                <p>係数 <InlineMath math="1728 = 12^3" /> は、<InlineMath math="j" /> を <InlineMath math="\tau" /> の関数として展開したときに、最初の項の係数が <InlineMath math="1" /> になるように選ばれています。この規格化により、展開の係数はすべて整数になります。第8章で、最初の2項を計算します。</p>
            </ContentBox>
            <p className="leading-relaxed">1つの複素数 <InlineMath math="j" /> が、複素トーラスの形を完全に指定します。すべての複素数が値として現れるかどうかは、第9章で保型関数の理論を使って調べます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>判別式 <InlineMath math="\Delta = g_2^3 - 27g_3^2" /> は <InlineMath math="0" /> にならない（Definition 3.5-1、Proposition 3.5-1）。</li>
                    <li><InlineMath math="j = 1728g_2^3/\Delta" /> は相似不変である（Definition 3.5-2）。</li>
                    <li><InlineMath math="j" /> が一致することと、格子が相似であることは同値である（Theorem 3.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
