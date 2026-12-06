import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IrreducibleAndPrimeElements() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                整数の素数には 2 つの特徴づけがあります。「それ以上分解できない」ことと、「積を割り切るなら因子のどちらかを割り切る」ことです。整数ではこの 2 つは同値ですが、一般の整域では異なる概念になります。この節では前者を既約元、後者を素元として定義し、PID では両者が一致することを示します。以下、<InlineMath math="D" /> は整域とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">既約元と素元の定義</h2>

            <p className="leading-relaxed">
                単元はどの元も割り切るので、分解の議論からは除外します。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (既約元)">
                <p>整域 <InlineMath math="D" /> の元 <InlineMath math="p" /> が <InlineMath math="0" /> でも単元でもなく、<InlineMath math="p = ab" /> ならば <InlineMath math="a" /> または <InlineMath math="b" /> が単元であるとき、<InlineMath math="p" /> を<b>既約元</b>（irreducible element）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (既約元の例)">
                <p><InlineMath math="\mathbb{Z}" /> の既約元は <InlineMath math="\pm p" />（<InlineMath math="p" /> は素数）である。<InlineMath math="\mathbb{R}[x]" /> の <InlineMath math="x^2 + 1" /> は既約元である。実際、<InlineMath math="x^2 + 1 = fg" /> で <InlineMath math="f, g" /> が単元（<InlineMath math="0" /> でない定数）でなければ、ともに 1 次式となり、<InlineMath math="x^2 + 1" /> は実数の根をもつことになるが、これは誤りである。</p>
                <p className="mt-2"><InlineMath math="\mathbb{Z}[i]" /> では <InlineMath math="2 = (1 + i)(1 - i)" /> で、<InlineMath math="1 \pm i" /> はノルム 2 なので単元でない。よって <InlineMath math="2" /> は <InlineMath math="\mathbb{Z}" /> では既約だが、<InlineMath math="\mathbb{Z}[i]" /> では既約でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                素数のもう 1 つの性質を、素イデアルの言葉を使って定義します。
            </p>

            <ContentBox type="definition" title="Definition 7.1-2 (素元)">
                <p>整域 <InlineMath math="D" /> の <InlineMath math="0" /> でない元 <InlineMath math="p" /> について、<InlineMath math="(p)" /> が素イデアルであるとき、<InlineMath math="p" /> を<b>素元</b>（prime element）という。すなわち、<InlineMath math="p" /> が <InlineMath math="0" /> でも単元でもなく、<InlineMath math="p \mid ab" /> ならば <InlineMath math="p \mid a" /> または <InlineMath math="p \mid b" /> であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (整数の素元)">
                <p>素数 <InlineMath math="p" /> について <InlineMath math="(p) = p\mathbb{Z}" /> は素イデアルなので（Example 3.1-1）、<InlineMath math="\pm p" /> は <InlineMath math="\mathbb{Z}" /> の素元である。<InlineMath math="6" /> は <InlineMath math="6 \mid 2 \cdot 3" /> だが <InlineMath math="6 \nmid 2" />、<InlineMath math="6 \nmid 3" /> なので素元でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                素元は常に既約元です。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (素元は既約元)">
                <p>整域 <InlineMath math="D" /> の素元は既約元である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> を素元とし、<InlineMath math="p = ab" /> とする。<InlineMath math="p \mid ab" /> なので <InlineMath math="p \mid a" /> または <InlineMath math="p \mid b" /> である。<InlineMath math="p \mid a" /> として <InlineMath math="a = pc" /> と書くと、<InlineMath math="p = pcb" /> である。<InlineMath math="p \neq 0" /> なので消去法則より <InlineMath math="cb = 1" /> となり、<InlineMath math="b" /> は単元である。<InlineMath math="p \mid b" /> の場合も同様に <InlineMath math="a" /> が単元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                逆は一般には成り立ちません。ノルムを使って、既約だが素元でない例を作ります。
            </p>

            <ContentBox type="example" title={<span>Example 7.1-3 (<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> の <InlineMath math="2" />)</span>}>
                <p><InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> でノルム <InlineMath math="N(a + b\sqrt{-5}) = a^2 + 5b^2" /> を使う。単元はノルム 1 の元 <InlineMath math="\pm 1" /> である。</p>
                <p className="mt-2"><b>既約であること。</b><InlineMath math="2 = \alpha\beta" /> なら <InlineMath math="4 = N(\alpha)N(\beta)" /> である。<InlineMath math="a^2 + 5b^2 = 2" /> は解をもたないので <InlineMath math="N(\alpha) = 1" /> または <InlineMath math="N(\beta) = 1" />、すなわち <InlineMath math="\alpha" /> か <InlineMath math="\beta" /> は単元である。</p>
                <p className="mt-2"><b>素元でないこと。</b></p>
                <BlockMath math="(1 + \sqrt{-5})(1 - \sqrt{-5}) = 6 = 2 \cdot 3" />
                <p>なので <InlineMath math="2 \mid (1 + \sqrt{-5})(1 - \sqrt{-5})" /> である。しかし <InlineMath math="(1 \pm \sqrt{-5})/2" /> は <InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> に属さないので、<InlineMath math="2 \nmid 1 \pm \sqrt{-5}" /> である。よって <InlineMath math="2" /> は素元でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">PID で既約元と素元が一致すること</h2>

            <p className="leading-relaxed">
                PID では、既約元の生成するイデアルが極大になるので、既約元と素元が一致します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (PID の既約元)">
                <p>PID <InlineMath math="D" /> の元 <InlineMath math="p" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="p" /> は既約元である。</p>
                <p className="mt-2">(2) <InlineMath math="(p)" /> は <InlineMath math="(0)" /> でない極大イデアルである。</p>
                <p className="mt-2">(3) <InlineMath math="p" /> は素元である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="p" /> は単元でないので <InlineMath math="(p) \neq D" />、<InlineMath math="p \neq 0" /> より <InlineMath math="(p) \neq (0)" /> である。<InlineMath math="(p) \subset (a)" /> とすると <InlineMath math="p = ab" /> と書ける。既約性より <InlineMath math="a" /> が単元なら <InlineMath math="(a) = D" />、<InlineMath math="b" /> が単元なら <InlineMath math="(a) = (p)" /> である。よって <InlineMath math="(p)" /> は極大である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (3)：極大イデアルは素イデアルである（Corollary 3.2-1）。</p>
                <p className="mt-2">(3) <InlineMath math="\Rightarrow" /> (1)：Proposition 7.1-1 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ガウス整数環は PID なので（Corollary 6.2-1）、既約性を確かめれば素元であることが分かります。
            </p>

            <ContentBox type="example" title={<span>Example 7.1-4 (<InlineMath math="\mathbb{Z}[i]" /> の素元)</span>}>
                <p><InlineMath math="1 + i" /> はノルムが素数 2 なので、<InlineMath math="1 + i = \alpha\beta" /> なら <InlineMath math="N(\alpha)" /> か <InlineMath math="N(\beta)" /> が 1 となり、既約元である。<InlineMath math="3" /> は、<InlineMath math="3 = \alpha\beta" /> で単元でない因子があればノルムが 3 の元が存在するが、<InlineMath math="a^2 + b^2 = 3" /> は解をもたないので、既約元である。Theorem 7.1-1 より <InlineMath math="1 + i" /> と <InlineMath math="3" /> は素元であり、<InlineMath math="\mathbb{Z}[i]/(1 + i)" /> と <InlineMath math="\mathbb{Z}[i]/(3)" /> は体である（Example 6.3-4 と一致する）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                既約元と素元の違いは、素因数分解の一意性と直結しています。
            </p>

            <ContentBox type="remark" title="既約元と素元の違いがもたらすもの">
                <p>Example 7.1-3 の等式 <InlineMath math="6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})" /> では、4 つの因子はいずれも既約元です（ノルムで確かめられます）。したがって <InlineMath math="6" /> は本質的に異なる 2 通りの既約元の積に分解されます。次節で見るように、素因数分解の一意性は「既約元がすべて素元である」ことと同値です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>既約元は、単元以外の因子に分解できない <InlineMath math="0" /> でも単元でもない元である。</li>
                    <li>素元は、<InlineMath math="(p)" /> が <InlineMath math="0" /> でない素イデアルとなる元、すなわち <InlineMath math="p \mid ab \Rightarrow p \mid a" /> または <InlineMath math="p \mid b" /> を満たす元である。</li>
                    <li>整域では素元は既約元であるが、逆は成り立たない（<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> の <InlineMath math="2" />）。</li>
                    <li>PID では、既約元、素元、極大イデアルの生成元は一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
