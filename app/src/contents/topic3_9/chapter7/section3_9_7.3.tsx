import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PIDImpliesUFD() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節の目標は、PID が UFD であることの証明です。Theorem 7.2-1 により、示すべきことは 2 つあります。既約元への分解が存在すること、そして既約元がすべて素元であることです。後者は Theorem 7.1-1 で示したので、残るのは分解の存在です。分解が無限に続かないことを、主イデアルの増大列が止まることから導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分解の存在</h2>

            <p className="leading-relaxed">
                <InlineMath math="a = bc" /> と分解すると <InlineMath math="(a) \subset (b)" /> であり、<InlineMath math="c" /> が単元でなければ包含は真です。分解を続けることは、主イデアルの真の増大列を作ることに対応します。PID では、そのような列は必ず止まります。
            </p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (主イデアルの昇鎖の停止)">
                <p>PID <InlineMath math="D" /> の主イデアルの増大列 <InlineMath math="(a_1) \subset (a_2) \subset (a_3) \subset \cdots" /> は、ある番号 <InlineMath math="n" /> から先で一定になる。すなわち <InlineMath math="m \geq n" /> ならば <InlineMath math="(a_m) = (a_n)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle U = \bigcup_k (a_k)" /> とおく。増大列の和集合なので、Theorem 3.3-2 の証明と同様に <InlineMath math="U" /> はイデアルである（2 元はある共通の <InlineMath math="(a_k)" /> に属する）。<InlineMath math="D" /> は PID なので <InlineMath math="U = (a)" /> と書け、<InlineMath math="a \in U" /> より、ある <InlineMath math="n" /> で <InlineMath math="a \in (a_n)" /> である。すると <InlineMath math="m \geq n" /> について</p>
                <BlockMath math="(a) \subset (a_n) \subset (a_m) \subset U = (a)" />
                <p>なので、<InlineMath math="(a_m) = (a_n)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この補題を使って、分解の存在を背理法で示します。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (既約分解の存在)">
                <p>PID <InlineMath math="D" /> の <InlineMath math="0" /> でも単元でもない元は、有限個の既約元の積に分解される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0" /> でも単元でもなく、既約元の有限積に分解されない元を「悪い元」と呼ぶ。悪い元 <InlineMath math="a_1" /> が存在したと仮定する。<InlineMath math="a_1" /> は既約元でない（既約元は 1 個の積である）ので、<InlineMath math="a_1 = bc" />（<InlineMath math="b, c" /> はともに単元でなく、<InlineMath math="0" /> でもない）と書ける。<InlineMath math="b" /> と <InlineMath math="c" /> がともに既約元の積なら <InlineMath math="a_1" /> も既約元の積になるので、少なくとも一方、たとえば <InlineMath math="b" /> は悪い元である。<InlineMath math="a_2 = b" /> とおくと、<InlineMath math="c" /> は単元でないので</p>
                <BlockMath math="(a_1) \subsetneq (a_2)" />
                <p>である（<InlineMath math="(a_1) = (a_2)" /> なら Proposition 5.3-1 より <InlineMath math="c" /> は単元になる）。同じ議論を悪い元 <InlineMath math="a_2" /> に繰り返すと、真の増大列 <InlineMath math="(a_1) \subsetneq (a_2) \subsetneq (a_3) \subsetneq \cdots" /> が得られ、Lemma 7.3-1 に反する。よって悪い元は存在しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ガウス整数で、分解を実際に求めてみます。ノルムを手がかりにします。
            </p>

            <ContentBox type="example" title={<span>Example 7.3-1 (<InlineMath math="\mathbb{Z}[i]" /> での <InlineMath math="10" /> の分解)</span>}>
                <p><InlineMath math="10 = 2 \cdot 5" /> であり、Example 5.2-2 より <InlineMath math="2 = -i(1 + i)^2" />、<InlineMath math="5 = (2 + i)(2 - i)" /> である。よって</p>
                <BlockMath math="10 = -i\,(1 + i)^2 (2 + i)(2 - i)" />
                <p>である。<InlineMath math="1 + i" />、<InlineMath math="2 \pm i" /> はノルムが素数（<InlineMath math="2, 5" />）なので既約元である。<InlineMath math="2 + i" /> と <InlineMath math="2 - i" /> は同伴でない（Example 5.3-2）ので、異なる既約因子である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一意性</h2>

            <p className="leading-relaxed">
                準備が整ったので、主定理を証明します。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 7.3-1 (<InlineMath math="\mathrm{PID} \Rightarrow \mathrm{UFD}" />)</span>}>
                <p>単項イデアル整域は一意分解整域である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>PID <InlineMath math="D" /> では、Proposition 7.3-1 より既約元への分解が存在し、Theorem 7.1-1 より既約元はすべて素元である。Theorem 7.2-1 より <InlineMath math="D" /> は UFD である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                これまでに PID であることを示した環に適用します。
            </p>

            <ContentBox type="corollary" title="Corollary 7.3-1 (代表的な UFD)">
                <p><InlineMath math="\mathbb{Z}" />、体 <InlineMath math="F" /> 上の多項式環 <InlineMath math="F[x]" />、ガウス整数環 <InlineMath math="\mathbb{Z}[i]" /> は UFD である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{Z}" /> は PID であり（Example 6.1-1）、<InlineMath math="F[x]" /> と <InlineMath math="\mathbb{Z}[i]" /> も PID である（Corollary 6.2-1）。Theorem 7.3-1 を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                多項式の既約分解は、係数体によって変わります。
            </p>

            <ContentBox type="example" title={<span>Example 7.3-2 (<InlineMath math="x^4 - 1" /> の既約分解)</span>}>
                <p><InlineMath math="\mathbb{Q}[x]" /> では</p>
                <BlockMath math="x^4 - 1 = (x - 1)(x + 1)(x^2 + 1)" />
                <p>が既約分解である。<InlineMath math="x^2 + 1" /> は有理数の根をもたない 2 次式なので、1 次式の積に分解できず既約である。<InlineMath math="\mathbb{C}[x]" /> では <InlineMath math="x^2 + 1 = (x - i)(x + i)" /> とさらに分解し、既約分解は <InlineMath math="(x - 1)(x + 1)(x - i)(x + i)" /> となる。どちらの体でも、分解は定数倍と順序を除いて一意である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.3-3 (<InlineMath math="1 + 3i" /> の分解)</span>}>
                <p><InlineMath math="N(1 + 3i) = 10 = 2 \cdot 5" /> なので、<InlineMath math="1 + 3i" /> はノルム 2 の既約元とノルム 5 の既約元の積と予想される。ノルム 2 の元は <InlineMath math="1 + i" /> の同伴元なので、<InlineMath math="1 + i" /> で割ってみると</p>
                <BlockMath math="\frac{1 + 3i}{1 + i} = \frac{(1 + 3i)(1 - i)}{2} = 2 + i" />
                <p>となる。よって <InlineMath math="1 + 3i = (1 + i)(2 + i)" /> が既約分解である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 7.3-1 の逆は成り立ちません。
            </p>

            <ContentBox type="remark" title="UFD だが PID でない整域">
                <p><InlineMath math="\mathbb{Z}[x]" /> は PID でありません（Proposition 6.1-1）が、第 8 章で UFD であることを示します（Theorem 8.3-1）。体 <InlineMath math="F" /> 上の 2 変数多項式環 <InlineMath math="F[x, y]" /> も同様です。したがって UFD は PID より真に広いクラスです。UFD の証明には、PID のようにイデアルを使う方法ではなく、多項式の内容を使うガウスの補題が使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>PID では主イデアルの増大列は必ず止まる。</li>
                    <li>これから、PID の <InlineMath math="0" /> でも単元でもない元は既約元の積に分解されることが従う。</li>
                    <li>既約元が素元であること（Theorem 7.1-1）と合わせて、PID は UFD である。</li>
                    <li><InlineMath math="\mathbb{Z}" />、<InlineMath math="F[x]" />、<InlineMath math="\mathbb{Z}[i]" /> は UFD であり、ノルムや根を手がかりに既約分解を求められる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
