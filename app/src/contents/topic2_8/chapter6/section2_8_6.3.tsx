import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ThirdIsomorphismTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §6.2 では、部分群と正規部分群の積に関する同型定理を学びました。本節では、商群をさらに商群で割った「商の商」に関する第三同型定理を学びます。<InlineMath math="(G/N)/(H/N) \cong G/H" /> という主張は、分数の約分に似た形をしており、商群の計算を大幅に簡単にします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第三同型定理</h2>

            <p>
                <InlineMath math="N \subset H" /> がどちらも <InlineMath math="G" /> の正規部分群のとき、<InlineMath math="N" /> で割ってから <InlineMath math="H/N" /> で割ることと、最初から <InlineMath math="H" /> で割ることは同じ結果を与えます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (第三同型定理)">
                <p><InlineMath math="N, H" /> を <InlineMath math="G" /> の正規部分群とし、<InlineMath math="N \subset H" /> とする。このとき <InlineMath math="H/N = \{hN \mid h \in H\}" /> は <InlineMath math="G/N" /> の正規部分群であり、</p>
                <BlockMath math="(G/N)/(H/N) \cong G/H" />
                <p className="mt-2">が成り立つ。この定理を<b>第三同型定理（third isomorphism theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N \trianglelefteq G" /> かつ <InlineMath math="N \subset H" /> なので <InlineMath math="N \trianglelefteq H" /> であり、<InlineMath math="H/N" /> は群である。<InlineMath math="\psi : G/N \to G/H" />、<InlineMath math="\psi(gN) = gH" /> と定める。</p>
                <p className="mt-2">well-defined であること：<InlineMath math="gN = g'N" /> なら <InlineMath math="g^{-1}g' \in N \subset H" /> なので <InlineMath math="gH = g'H" /> である。</p>
                <p className="mt-2">準同型で全射であること：<InlineMath math="\psi(gN\,g'N) = \psi(gg'N) = gg'H = (gH)(g'H)" /> であり、<InlineMath math="G/H" /> の任意の元 <InlineMath math="gH" /> は <InlineMath math="\psi(gN)" /> である。</p>
                <p className="mt-2">核：<InlineMath math="\psi(gN) = H" /> は <InlineMath math="g \in H" /> と同値である。<InlineMath math="g \in H" /> なら <InlineMath math="gN \in H/N" /> である。逆に <InlineMath math="gN \in H/N" /> なら <InlineMath math="gN = hN" />（<InlineMath math="h \in H" />）であり、<InlineMath math="g \in hN \subset H" /> である。よって <InlineMath math="\mathrm{Ker}\, \psi = H/N" /> である。</p>
                <p className="mt-2">Theorem 5.2-1 より <InlineMath math="H/N \trianglelefteq G/N" /> であり、第一同型定理（Theorem 6.1-1）より <InlineMath math="(G/N)/(H/N) \cong G/H" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\mathbb{Z}" /> の商群で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.3-1 (<InlineMath math="(\mathbb{Z}/12\mathbb{Z})/(4\mathbb{Z}/12\mathbb{Z})" />)</span>}>
                <p><InlineMath math="G = \mathbb{Z}" />、<InlineMath math="N = 12\mathbb{Z}" />、<InlineMath math="H = 4\mathbb{Z}" /> とする。<InlineMath math="12\mathbb{Z} \subset 4\mathbb{Z}" /> であり、<InlineMath math="4\mathbb{Z}/12\mathbb{Z} = \{\overline{0}, \overline{4}, \overline{8}\} = \langle \overline{4} \rangle \leq \mathbb{Z}/12\mathbb{Z}" /> である。定理より</p>
                <BlockMath math="(\mathbb{Z}/12\mathbb{Z})/\langle \overline{4} \rangle \cong \mathbb{Z}/4\mathbb{Z}" />
                <p className="mt-2">である。左辺の位数は <InlineMath math="12/3 = 4" /> であり、同型写像は <InlineMath math="\overline{k} + \langle \overline{4} \rangle \mapsto k + 4\mathbb{Z}" /> である。たとえば剰余類 <InlineMath math="\{\overline{1}, \overline{5}, \overline{9}\}" /> は <InlineMath math="1 + 4\mathbb{Z}" /> に対応する。これは Example 4.2-5 で直接計算した結果と一致する。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.3-2 (一般の <InlineMath math="m \mid n" />)</span>}>
                <p>正の整数 <InlineMath math="m, n" /> が <InlineMath math="m \mid n" /> をみたすとき、<InlineMath math="n\mathbb{Z} \subset m\mathbb{Z}" /> であり、定理より</p>
                <BlockMath math="(\mathbb{Z}/n\mathbb{Z})/(m\mathbb{Z}/n\mathbb{Z}) \cong \mathbb{Z}/m\mathbb{Z}" />
                <p className="mt-2">である。これは「<InlineMath math="n" /> で割った余りがわかれば、<InlineMath math="m" /> で割った余りもわかる」ことの群論的な表現である。同型写像は、<InlineMath math="n" /> を法とする剰余類を <InlineMath math="m" /> を法とする剰余類に読み替える写像から得られる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第三同型定理の応用</h2>

            <p>
                行列の群にも適用してみます。
            </p>

            <ContentBox type="example" title="Example 6.3-3 (行列群での第三同型定理)">
                <p><InlineMath math="G = GL_2(\mathbb{R})" />、<InlineMath math="H = GL_2^{+}(\mathbb{R})" />（行列式が正の行列全体、Example 6.2-2）、<InlineMath math="N = SL_2(\mathbb{R})" /> とする。<InlineMath math="H" /> は、<InlineMath math="A" /> に <InlineMath math="\det A" /> の符号を対応させる <InlineMath math="G" /> から <InlineMath math="\{\pm 1\}" /> への準同型の核なので正規部分群であり、<InlineMath math="N \subset H" /> である。定理より</p>
                <BlockMath math="(G/N)/(H/N) \cong G/H" />
                <p className="mt-2">である。左辺は、<InlineMath math="\det" /> による同型 <InlineMath math="G/N \cong \mathbb{R}^{\times}" /> のもとで <InlineMath math="H/N" /> が <InlineMath math="\mathbb{R}_{>0}" /> に対応するので <InlineMath math="\mathbb{R}^{\times}/\mathbb{R}_{>0}" /> と同型である。右辺は符号の準同型に第一同型定理を適用して <InlineMath math="\{\pm 1\}" /> と同型である。よって <InlineMath math="\mathbb{R}^{\times}/\mathbb{R}_{>0} \cong \{\pm 1\}" /> が得られる。</p>

            </ContentBox>

            <p>
                有限群では、定理から位数の関係が読み取れます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (商群の位数の関係)">
                <p><InlineMath math="G" /> を有限群、<InlineMath math="N, H" /> を <InlineMath math="G" /> の正規部分群で <InlineMath math="N \subset H" /> とすると</p>
                <BlockMath math="|G/H| = \frac{|G/N|}{|H/N|}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.3-1 より <InlineMath math="|G/H| = |(G/N)/(H/N)|" /> である。ラグランジュの定理を群 <InlineMath math="G/N" /> とその部分群 <InlineMath math="H/N" /> に適用すると、右辺は <InlineMath math="|G/N|/|H/N|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この関係は、指数の乗法性（Proposition 3.4-1）を商群の言葉で述べたものになっています。
            </p>

            <ContentBox type="example" title={<span>Example 6.3-4 (<InlineMath math="S_3" /> での確認)</span>}>
                <p><InlineMath math="G = S_3" />、<InlineMath math="H = \langle (1\,2\,3) \rangle" />、<InlineMath math="N = \{e\}" /> とする。<InlineMath math="|G/N| = 6" />、<InlineMath math="|H/N| = 3" /> であり、Proposition 6.3-1 より <InlineMath math="|G/H| = 6/3 = 2" /> である。これは <InlineMath math="[S_3 : \langle (1\,2\,3) \rangle] = 2" /> と一致する。</p>

            </ContentBox>

            <p>
                第三同型定理の形は、分数の計算を思い起こさせます。
            </p>

            <ContentBox type="remark" title="分数の約分との類似">
                <p><InlineMath math="(G/N)/(H/N) \cong G/H" /> は、分数の計算 <InlineMath math="\frac{a/c}{b/c} = \frac{a}{b}" /> のように「<InlineMath math="N" /> を約分した」形をしているので覚えやすい定理です。ただし <InlineMath math="G/N" /> は数の割り算ではなく剰余類の集合であり、この類似はあくまで記憶の助けにすぎません。実際、<InlineMath math="N" /> や <InlineMath math="H" /> が正規部分群でなければ商群そのものが定義できず、等式は意味をもちません。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「第三同型定理」の内容を、次にまとめます。続く §6.4 では「対応定理」に進みます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第三同型定理：<InlineMath math="N \subset H" /> がともに <InlineMath math="G" /> の正規部分群なら、<InlineMath math="H/N \trianglelefteq G/N" /> かつ <InlineMath math="(G/N)/(H/N) \cong G/H" /> である。</li>
                    <li>証明は <InlineMath math="gN \mapsto gH" /> に第一同型定理を適用する。</li>
                    <li><InlineMath math="m \mid n" /> なら <InlineMath math="(\mathbb{Z}/n\mathbb{Z})/(m\mathbb{Z}/n\mathbb{Z}) \cong \mathbb{Z}/m\mathbb{Z}" /> である。</li>
                    <li>有限群では <InlineMath math="|G/H| = |G/N|/|H/N|" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
