import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SecondIsomorphismTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §6.1 の第一同型定理を使うと、商群どうしの間にさまざまな同型関係が導かれます。本節では、部分群 <InlineMath math="H" /> と正規部分群 <InlineMath math="N" /> が与えられたときに成り立つ第二同型定理を学びます。<InlineMath math="H" /> と <InlineMath math="N" /> から作られる四つの部分群の関係を表すこの定理は、その形からダイヤモンド同型定理とも呼ばれます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第二同型定理</h2>

            <p>
                §3.2 で、二つの部分群の積 <InlineMath math="HK" /> は一般には部分群にならないことを見ました（Example 3.2-4）。しかし、一方が正規部分群なら部分群になります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (部分群と正規部分群の積)">
                <p><InlineMath math="H \leq G" />、<InlineMath math="N \trianglelefteq G" /> とする。このとき次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="HN = NH" /> であり、<InlineMath math="HN" /> は <InlineMath math="G" /> の部分群である。</p>
                <p className="mt-2">(2) <InlineMath math="N \trianglelefteq HN" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="H \cap N \trianglelefteq H" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="h \in H" />、<InlineMath math="n \in N" /> について、<InlineMath math="hn = (hnh^{-1})h" /> であり、<InlineMath math="N" /> の正規性より <InlineMath math="hnh^{-1} \in N" /> なので <InlineMath math="hn \in NH" /> である。同様に <InlineMath math="nh = h(h^{-1}nh) \in HN" /> である。よって <InlineMath math="HN = NH" /> である。<InlineMath math="HN" /> は <InlineMath math="e = ee" /> を含む。<InlineMath math="h_1n_1, h_2n_2 \in HN" /> について</p>
                <BlockMath math="\begin{aligned} (h_1n_1)(h_2n_2)^{-1} &= h_1n_1n_2^{-1}h_2^{-1} \\ &= (h_1h_2^{-1})\bigl(h_2(n_1n_2^{-1})h_2^{-1}\bigr) \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="h_1h_2^{-1} \in H" />、<InlineMath math="h_2(n_1n_2^{-1})h_2^{-1} \in N" /> なので、これは <InlineMath math="HN" /> に属する。Proposition 2.1-3 より <InlineMath math="HN \leq G" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="N \subset HN" /> であり、<InlineMath math="N" /> は <InlineMath math="G" /> のすべての元による共役で閉じているので、<InlineMath math="HN" /> の元による共役でも閉じている。</p>
                <p className="mt-2">(3) <InlineMath math="H \cap N \leq H" /> である（Proposition 2.4-1）。<InlineMath math="h \in H" />、<InlineMath math="x \in H \cap N" /> なら、<InlineMath math="hxh^{-1}" /> は <InlineMath math="H" /> が積と逆元で閉じることから <InlineMath math="H" /> に属し、<InlineMath math="N" /> の正規性から <InlineMath math="N" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この準備のもとで、第二同型定理を述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (第二同型定理)">
                <p><InlineMath math="H \leq G" />、<InlineMath math="N \trianglelefteq G" /> ならば</p>
                <BlockMath math="H/(H \cap N) \cong HN/N" />
                <p className="mt-2">が成り立つ。この定理を<b>第二同型定理（second isomorphism theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 6.2-1 より、両辺の商群は意味をもつ。<InlineMath math="\varphi : H \to HN/N" />、<InlineMath math="\varphi(h) = hN" /> と定める。これは自然な射影 <InlineMath math="HN \to HN/N" /> を <InlineMath math="H" /> に制限したものなので準同型である（Theorem 5.2-2）。</p>
                <p className="mt-2">全射であること：<InlineMath math="HN/N" /> の元 <InlineMath math="hnN" />（<InlineMath math="h \in H" />、<InlineMath math="n \in N" />）は <InlineMath math="hnN = hN = \varphi(h)" /> と書ける。</p>
                <p className="mt-2">核：<InlineMath math="\varphi(h) = N \Leftrightarrow h \in N" /> であり、<InlineMath math="h \in H" /> なので <InlineMath math="\mathrm{Ker}\, \varphi = H \cap N" /> である。</p>
                <p className="mt-2">第一同型定理（Theorem 6.1-1）より <InlineMath math="H/(H \cap N) \cong HN/N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                整数の加法群で確かめます。加法的記法では <InlineMath math="HN" /> は <InlineMath math="H + N" /> になります。
            </p>

            <ContentBox type="example" title={<span>Example 6.2-1 (<InlineMath math="\mathbb{Z}" /> での第二同型定理)</span>}>
                <p><InlineMath math="H = 4\mathbb{Z}" />、<InlineMath math="N = 6\mathbb{Z}" /> とする。Example 2.2-5 より <InlineMath math="H + N = 2\mathbb{Z}" />、<InlineMath math="H \cap N = 12\mathbb{Z}" /> である。定理より</p>
                <BlockMath math="4\mathbb{Z}/12\mathbb{Z} \cong 2\mathbb{Z}/6\mathbb{Z}" />
                <p className="mt-2">である。左辺の元は <InlineMath math="0, 4, 8" /> の剰余類、右辺の元は <InlineMath math="0, 2, 4" /> の剰余類で、どちらも位数 <InlineMath math="3" /> である。同型写像は <InlineMath math="4k + 12\mathbb{Z} \mapsto 4k + 6\mathbb{Z}" /> であり、<InlineMath math="4 \mapsto 4" />、<InlineMath math="8 \mapsto 8 + 6\mathbb{Z} = 2 + 6\mathbb{Z}" /> と対応する。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (行列群での第二同型定理)">
                <p><InlineMath math="G = GL_2(\mathbb{R})" />、<InlineMath math="H = \{cI \mid c \neq 0\}" />（スカラー行列の群）、<InlineMath math="N = SL_2(\mathbb{R})" /> とする。行列式が正の行列全体を <InlineMath math="GL_2^{+}(\mathbb{R})" /> と書く。<InlineMath math="\det(cA) = c^2\det A" /> なので <InlineMath math="HN \subset GL_2^{+}(\mathbb{R})" /> である。逆に <InlineMath math="\det g = t > 0" /> なら <InlineMath math="g = (\sqrt{t}\,I)(g/\sqrt{t})" /> で、<InlineMath math="\det(g/\sqrt{t}) = t/t = 1" /> なので <InlineMath math="g \in HN" /> である。よって <InlineMath math="HN = GL_2^{+}(\mathbb{R})" /> である。また <InlineMath math="H \cap N = \{cI \mid c^2 = 1\} = \{\pm I\}" /> である。定理より</p>
                <BlockMath math="H/\{\pm I\} \cong GL_2^{+}(\mathbb{R})/SL_2(\mathbb{R})" />
                <p className="mt-2">であり、右辺は <InlineMath math="\det" /> に第一同型定理を適用して <InlineMath math="\mathbb{R}_{>0}" /> と同型である。<InlineMath math="H \cong \mathbb{R}^{\times}" /> と合わせると、<InlineMath math="\mathbb{R}^{\times}/\{\pm 1\} \cong \mathbb{R}_{>0}" />（<InlineMath math="c \mapsto c^2" /> による）が得られる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位数の公式と正規性の役割</h2>

            <p>
                第二同型定理の両辺の位数を比べると、§3.2 で別の方法で示した公式が再び得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (積の位数の公式)">
                <p><InlineMath math="G" /> を有限群、<InlineMath math="H \leq G" />、<InlineMath math="N \trianglelefteq G" /> とすると</p>
                <BlockMath math="|HN| = \frac{|H||N|}{|H \cap N|}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.2-1 の両辺の位数をラグランジュの定理で計算すると、<InlineMath math="|H|/|H \cap N| = |HN|/|N|" /> である。両辺に <InlineMath math="|N|" /> を掛ければよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="S_3" /> で、定理と公式を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.2-3 (<InlineMath math="S_3" /> での第二同型定理)</span>}>
                <p><InlineMath math="H = \langle (1\,2) \rangle" />、<InlineMath math="N = \langle (1\,2\,3) \rangle \trianglelefteq S_3" /> とする。<InlineMath math="H \cap N = \{e\}" /> なので、Corollary 6.2-1 より <InlineMath math="|HN| = 2 \cdot 3/1 = 6" />、すなわち <InlineMath math="HN = S_3" /> である。定理より</p>
                <BlockMath math="H \cong H/\{e\} \cong S_3/N" />
                <p className="mt-2">であり、どちらも位数 <InlineMath math="2" /> の群である。<InlineMath math="S_3/N" /> の二つの元 <InlineMath math="N" />、<InlineMath math="(1\,2)N" /> に、<InlineMath math="H" /> の <InlineMath math="e" />、<InlineMath math="(1\,2)" /> がそれぞれ対応している。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.2-4 (正規性の仮定の必要性)">
                <p><InlineMath math="H = \langle (1\,2) \rangle" />、<InlineMath math="K = \langle (1\,3) \rangle" /> はどちらも <InlineMath math="S_3" /> の正規部分群でない。Example 3.2-4 で見たように <InlineMath math="HK" /> は 4 個の元からなり、部分群ではない。したがって <InlineMath math="HK/K" /> という商群は意味をもたず、Proposition 6.2-1 と Theorem 6.2-1 の結論は、一方が正規でなければ成り立たない。</p>

            </ContentBox>

            <p>
                第二同型定理は、ある図形の名前で呼ばれることがあります。
            </p>

            <ContentBox type="remark" title="ダイヤモンド同型定理という名前">
                <p><InlineMath math="HN" /> を一番上、<InlineMath math="H \cap N" /> を一番下に置き、その間の左に <InlineMath math="H" />、右に <InlineMath math="N" /> を並べて包含関係を線で結ぶと、ひし形（ダイヤモンド）の図ができます。第二同型定理は、このひし形の向かい合う二辺、すなわち「<InlineMath math="H" /> から <InlineMath math="H \cap N" /> へ」の辺と「<InlineMath math="HN" /> から <InlineMath math="N" /> へ」の辺について、商群が同型であることを主張しています。このため英語では diamond isomorphism theorem とも呼ばれます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「第二同型定理」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「第三同型定理」を扱います。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="H \leq G" />、<InlineMath math="N \trianglelefteq G" /> なら、<InlineMath math="HN = NH" /> は部分群で、<InlineMath math="N \trianglelefteq HN" />、<InlineMath math="H \cap N \trianglelefteq H" /> である。</li>
                    <li>第二同型定理：<InlineMath math="H/(H \cap N) \cong HN/N" />。証明は <InlineMath math="h \mapsto hN" /> に第一同型定理を適用する。</li>
                    <li>有限群では <InlineMath math="|HN| = |H||N|/|H \cap N|" /> である。</li>
                    <li>正規性の仮定がないと、<InlineMath math="HN" /> は部分群とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
