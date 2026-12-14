import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function TensorProduct() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">2 つの加群の元の「積」を作りたいことがあります。ベクトル空間の場合なら、基底の対を新しい基底にすれば作れました。しかし一般の加群には基底がありません。</p>

            <p className="leading-relaxed">そこで性質のほうから定義します。テンソル積は、双線形な写像がすべてそこを通る加群です。まず普遍性で定義し、次に存在を示します。以下、<InlineMath math="A" /> は可換環とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍性による定義</h2>

            <p className="leading-relaxed"><InlineMath math="A" /> 加群 <InlineMath math="M" />、<InlineMath math="N" />、<InlineMath math="P" /> に対し、写像 <InlineMath math="f : M \times N \to P" /> が各変数について <InlineMath math="A" /> 線形のとき、<InlineMath math="A" /> 双線形といいます。双線形写像を線形写像に置き換えることが、テンソル積の役割です。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (テンソル積)">
                <p><InlineMath math="A" /> 加群 <InlineMath math="T" /> と双線形写像 <InlineMath math="\tau : M \times N \to T" /> が、次の普遍性をもつとき、<InlineMath math="T" /> を <InlineMath math="M" /> と <InlineMath math="N" /> の<b>テンソル積（tensor product）</b>といい、<InlineMath math="M \otimes_A N" /> と書く。<InlineMath math="\tau(m, n)" /> は <InlineMath math="m \otimes n" /> と書く。</p>
                <p className="mt-2">任意の双線形写像 <InlineMath math="f : M \times N \to P" /> に対して、<InlineMath math="f = g \circ \tau" /> となる線形写像 <InlineMath math="g : T \to P" /> がただ 1 つある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (普遍性の使い方)">
                <p><InlineMath math="k[x] \times k[y] \to k[x, y]" />、<InlineMath math="(f, g) \mapsto f g" /> は双線形で、<InlineMath math="x^i \otimes y^j" /> と <InlineMath math="x^i y^j" /> が対応して、次の同型が得られる。</p>
                <BlockMath math="k[x] \otimes_k k[y] \cong k[x, y]" />
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>テンソル積の普遍性。双線形写像 <InlineMath math="f" /> は、線形写像 <InlineMath math="g" /> を通る</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">普遍性をもつものは、あれば同型を除いて一意です。存在は、すべての対を基底とする自由加群を作り、双線形性の関係で割ることで示します。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (テンソル積の存在と一意性)">
                <p>任意の <InlineMath math="A" /> 加群 <InlineMath math="M" />、<InlineMath math="N" /> に対してテンソル積が存在し、同型を除いて一意である。<InlineMath math="M \otimes_A N" /> は、元 <InlineMath math="m \otimes n" /> の有限和の全体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> を <InlineMath math="M \times N" /> を基底とする自由加群とする。<InlineMath math="(m + m', n) - (m, n) - (m', n)" />、<InlineMath math="(m, n + n') - (m, n) - (m, n')" />、<InlineMath math="(a m, n) - a (m, n)" />、<InlineMath math="(m, a n) - a (m, n)" /> の形の元で生成される部分加群を <InlineMath math="R" /> とし、<InlineMath math="T = F/R" />、<InlineMath math="m \otimes n" /> を <InlineMath math="(m, n)" /> の類とする。双線形写像 <InlineMath math="f" /> は <InlineMath math="F" /> から <InlineMath math="P" /> への線形写像を定め、<InlineMath math="R" /> を消すので <InlineMath math="T" /> を通る。一意性は、<InlineMath math="T" /> が <InlineMath math="m \otimes n" /> で生成されることによる。同型の一意性は、普遍性を 2 回使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">構成は抽象的ですが、計算は関係式 <InlineMath math="a m \otimes n = m \otimes a n" /> を使います。係数を左右に移せることから、意外な消滅が起こります。</p>

            <ContentBox type="example" title="Example 6.1-2 (ねじれ加群のテンソル積)">
                <p>(1) <InlineMath math="\mathbb{Z}/m \otimes_{\mathbb{Z}} \mathbb{Z}/n \cong \mathbb{Z}/\gcd(m, n)" /> である。<InlineMath math="\mathbb{Z}/2 \otimes \mathbb{Z}/3 = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}/n = 0" /> である。<InlineMath math="q \otimes x = (q/n) \otimes n x = 0" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">写像のテンソル積も定まります。<InlineMath math="f : M \to M'" />、<InlineMath math="g : N \to N'" /> に対して、<InlineMath math="f \otimes g (m \otimes n) = f(m) \otimes g(n)" /> となる線形写像がただ 1 つあります。これも普遍性の応用です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単元が零になる例</h2>

            <p className="leading-relaxed">テンソル積では、元が <InlineMath math="0" /> かどうかを判断するのが簡単ではありません。部分加群の中では <InlineMath math="0" /> でない元が、大きい加群の中では <InlineMath math="0" /> になることがあります。</p>

            <ContentBox type="example" title="Example 6.1-3 (部分加群では非零、大きい加群では零)">
                <p><InlineMath math="\mathbb{Z}" /> の部分加群 <InlineMath math="2 \mathbb{Z}" /> と <InlineMath math="N = \mathbb{Z}/2" /> を考える。<InlineMath math="2 \mathbb{Z} \cong \mathbb{Z}" /> なので <InlineMath math="2 \mathbb{Z} \otimes N \cong \mathbb{Z}/2" /> で、<InlineMath math="2 \otimes 1 \neq 0" /> である。しかし <InlineMath math="\mathbb{Z} \otimes N" /> では <InlineMath math="2 \otimes 1 = 1 \otimes 2 = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">つまりテンソル積は、単射を単射に保つとは限りません。この現象を調べることが、後で扱う平坦性の主題です。</p>

            <ContentBox type="remark" title="テンソル積の意味">
                <p>テンソル積は、双線形写像を線形写像に直す装置です。また <InlineMath math="B" /> が <InlineMath math="A" /> 代数のとき、<InlineMath math="B \otimes_A M" /> は <InlineMath math="M" /> の係数を <InlineMath math="B" /> に広げた加群になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、テンソル積を普遍性で定義しました。次の節では、テンソル積の基本的な性質を調べます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>テンソル積は、双線形写像がすべて通る加群として特徴づけられる。</li>
                    <li>自由加群を双線形の関係式で割って構成する。</li>
                    <li>元は <InlineMath math="m \otimes n" /> の有限和で、単射が保たれないことがある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
