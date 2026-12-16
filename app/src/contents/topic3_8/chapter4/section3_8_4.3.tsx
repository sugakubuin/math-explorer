import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GroupsOfOrderPQ() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §3.4 では、素数 <InlineMath math="p < q" /> について <InlineMath math="p \nmid q - 1" /> なら位数 <InlineMath math="pq" /> の群は巡回群だけであることを示しました。<InlineMath math="p \mid q - 1" /> の場合には非可換群が現れます。この節では、シローの定理で群を半直積に分解し、可能な作用 <InlineMath math="\varphi" /> を調べることで、位数 <InlineMath math="pq" /> の群を完全に分類します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">半直積の同型</h2>

            <p className="leading-relaxed">
                半直積 <InlineMath math="\mathbb{Z}/q\mathbb{Z} \rtimes_\varphi \mathbb{Z}/p\mathbb{Z}" /> を調べるには、まず作用の行き先である自己同型群を知る必要があります。巡回群の自己同型群は、剰余環の単数群 <InlineMath math="(\mathbb{Z}/n\mathbb{Z})^\times = \{a \bmod n \mid \gcd(a, n) = 1\}" /> で記述できます。
            </p>

            <ContentBox type="lemma" title="Lemma 4.3-1 (巡回群の自己同型群)">
                <p><InlineMath math="a \in (\mathbb{Z}/n\mathbb{Z})^\times" /> に <InlineMath math="a" /> 倍写像 <InlineMath math="m_a(x) = ax" /> を対応させる写像は、同型</p>
                <BlockMath math="(\mathbb{Z}/n\mathbb{Z})^\times \cong \mathrm{Aut}(\mathbb{Z}/n\mathbb{Z})" />
                <p>を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の自己同型とし、<InlineMath math="a = f(1)" /> とおく。<InlineMath math="f(x) = f(1 + \cdots + 1) = xa" /> なので <InlineMath math="f = m_a" /> であり、<InlineMath math="f" /> は <InlineMath math="a" /> で決まる。<InlineMath math="f" /> は全射なので <InlineMath math="a" /> は生成元であり、生成元であることは <InlineMath math="\gcd(a, n) = 1" /> と同値である。逆に <InlineMath math="\gcd(a, n) = 1" /> なら <InlineMath math="m_a" /> は準同型で、<InlineMath math="ab \equiv 1" /> となる <InlineMath math="b" /> について <InlineMath math="m_b" /> が逆写像になるので、自己同型である。最後に <InlineMath math="m_a \circ m_b = m_{ab}" /> なので、<InlineMath math="a \mapsto m_a" /> は全単射な準同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                素数 7 の場合に具体的に計算します。
            </p>

            <ContentBox type="example" title={<span>Example 4.3-1 (<InlineMath math="\mathbb{Z}/7\mathbb{Z}" /> の自己同型群)</span>}>
                <p><InlineMath math="\mathrm{Aut}(\mathbb{Z}/7\mathbb{Z}) \cong (\mathbb{Z}/7\mathbb{Z})^\times = \{1, 2, 3, 4, 5, 6\}" /> は位数 6 である。3 の冪を 7 を法として計算すると</p>
                <BlockMath math="3, \ 2, \ 6, \ 4, \ 5, \ 1" />
                <p>となり、すべての元が現れるので、この群は 3 倍写像が生成する位数 6 の巡回群である。位数 3 の部分群は <InlineMath math="\langle 3^2 \rangle = \langle 2 \rangle = \{1, 2, 4\}" /> であり、Example 4.2-2 の作用 <InlineMath math="\varphi_1 = m_2" /> はこの部分群に値をとる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                異なる作用 <InlineMath math="\varphi" /> から同型な半直積が得られることがあります。<InlineMath math="H" /> の自己同型で作用を取り替えても、群は変わりません。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (半直積の同型)">
                <p>準同型 <InlineMath math="\varphi : H \to \mathrm{Aut}(N)" /> と <InlineMath math="\alpha \in \mathrm{Aut}(H)" /> について、<InlineMath math="\varphi' = \varphi \circ \alpha" /> とおくと、<InlineMath math="N \rtimes_{\varphi'} H \cong N \rtimes_\varphi H" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi : N \rtimes_{\varphi'} H \to N \rtimes_\varphi H" /> を <InlineMath math="\Phi(n, h) = (n, \alpha(h))" /> で定める。<InlineMath math="\alpha" /> は全単射なので <InlineMath math="\Phi" /> も全単射である。<InlineMath math="\varphi'_h = \varphi_{\alpha(h)}" /> に注意すると</p>
                <BlockMath math="\begin{aligned} \Phi((n, h)(n', h')) &= (n\varphi_{\alpha(h)}(n'),\ \alpha(hh')) \\ &= (n, \alpha(h))(n', \alpha(h')) \\ &= \Phi(n, h)\,\Phi(n', h') \end{aligned}" />
                <p>であり、<InlineMath math="\Phi" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題を位数 21 の場合に当てはめます。
            </p>

            <ContentBox type="example" title="Example 4.3-2 (作用の取り替え)">
                <p><InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> から <InlineMath math="\mathrm{Aut}(\mathbb{Z}/7\mathbb{Z})" /> への準同型 <InlineMath math="\varphi" />、<InlineMath math="\psi" /> を、生成元 1 をそれぞれ 2 倍写像、4 倍写像に送るものとする（<InlineMath math="2^3 \equiv 4^3 \equiv 1 \pmod 7" />）。<InlineMath math="\alpha(c) = 2c" /> は <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> の自己同型であり、<InlineMath math="\varphi(\alpha(1)) = \varphi(2) = m_2 \circ m_2 = m_4 = \psi(1)" /> なので <InlineMath math="\psi = \varphi \circ \alpha" /> である。Proposition 4.3-1 より、2 つの半直積は同型である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分類定理</h2>

            <p className="leading-relaxed">
                以上の準備で、位数 <InlineMath math="pq" /> の群の分類が完成します。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 4.3-1 (位数 <InlineMath math="pq" /> の群の分類)</span>}>
                <p><InlineMath math="p < q" /> を素数とする。</p>
                <p>(1) <InlineMath math="p \nmid q - 1" /> なら、位数 <InlineMath math="pq" /> の群は <InlineMath math="\mathbb{Z}/pq\mathbb{Z}" /> と同型なものに限る。</p>
                <p>(2) <InlineMath math="p \mid q - 1" /> なら、位数 <InlineMath math="pq" /> の群は、同型を除いて <InlineMath math="\mathbb{Z}/pq\mathbb{Z}" /> と非可換な半直積 <InlineMath math="\mathbb{Z}/q\mathbb{Z} \rtimes_\varphi \mathbb{Z}/p\mathbb{Z}" />（<InlineMath math="\varphi" /> は自明でない準同型）のちょうど 2 つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|G| = pq" /> とする。シロー <InlineMath math="q" />-部分群 <InlineMath math="Q" /> は正規であり（Proposition 3.4-1）、シロー <InlineMath math="p" />-部分群 <InlineMath math="P" /> をとると、位数が互いに素なので <InlineMath math="P \cap Q = \{e\}" />、<InlineMath math="|QP| = pq" /> より <InlineMath math="QP = G" /> である。よって <InlineMath math="G" /> は <InlineMath math="Q" /> と <InlineMath math="P" /> の内部半直積であり、Theorem 4.2-1 より、ある準同型 <InlineMath math="\varphi" /> について</p>
                <BlockMath math="G \cong \mathbb{Z}/q\mathbb{Z} \rtimes_\varphi \mathbb{Z}/p\mathbb{Z}" />
                <p>である。Lemma 4.3-1 より <InlineMath math="\varphi" /> の値域は位数 <InlineMath math="q - 1" /> の群 <InlineMath math="(\mathbb{Z}/q\mathbb{Z})^\times" /> とみなせる。像 <InlineMath math="\varphi(\mathbb{Z}/p\mathbb{Z})" /> の位数は、第一同型定理より <InlineMath math="p" /> の約数で、ラグランジュの定理より <InlineMath math="q - 1" /> の約数である。</p>
                <p className="mt-4">(1) <InlineMath math="p \nmid q - 1" /> なら像の位数は 1 で、<InlineMath math="\varphi" /> は自明である。よって <InlineMath math="G \cong \mathbb{Z}/q\mathbb{Z} \times \mathbb{Z}/p\mathbb{Z} \cong \mathbb{Z}/pq\mathbb{Z}" /> である（2-8 群論I の Theorem 5.3-2）。</p>
                <p className="mt-4">(2) <InlineMath math="p \mid q - 1" /> とする。<InlineMath math="\varphi" /> が自明なら (1) と同様に <InlineMath math="G \cong \mathbb{Z}/pq\mathbb{Z}" /> である。<InlineMath math="\varphi" /> が自明でなければ、像の位数は <InlineMath math="p" /> で <InlineMath math="\varphi" /> は単射である。</p>
                <p className="mt-4">ここで <InlineMath math="(\mathbb{Z}/q\mathbb{Z})^\times" /> の位数 <InlineMath math="p" /> の部分群はただ 1 つであることを示す。存在はコーシーの定理（Theorem 3.1-1）による。位数 <InlineMath math="p" /> の部分群 <InlineMath math="U" /> の元 <InlineMath math="u" /> はラグランジュの定理より <InlineMath math="u^p = 1" /> を満たし、体 <InlineMath math="\mathbb{F}_q = \mathbb{Z}/q\mathbb{Z}" /> 上の多項式 <InlineMath math="x^p - 1" /> の根である。体上の <InlineMath math="p" /> 次多項式の根は高々 <InlineMath math="p" /> 個なので、<InlineMath math="U" /> はこの多項式の根全体に一致し、<InlineMath math="U" /> はただ 1 つに決まる。</p>
                <p className="mt-4">自明でない 2 つの準同型 <InlineMath math="\varphi, \varphi'" /> はともに単射で、像はどちらも <InlineMath math="U" /> である。<InlineMath math="\alpha = \varphi^{-1} \circ \varphi'" />（<InlineMath math="\varphi^{-1}" /> は <InlineMath math="U" /> から <InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> への逆写像）は <InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> の自己同型で、<InlineMath math="\varphi' = \varphi \circ \alpha" /> を満たすので、Proposition 4.3-1 より 2 つの半直積は同型である。また、<InlineMath math="\varphi" /> が自明でなければ、Proposition 4.2-1 (3) より <InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> の元の共役が <InlineMath math="\mathbb{Z}/q\mathbb{Z}" /> の元を動かすので、半直積は非可換であり <InlineMath math="\mathbb{Z}/pq\mathbb{Z}" /> と同型でない。以上で、同型類はちょうど 2 つである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な位数に当てはめます。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (位数 6、21、15 の群)">
                <p>(1) <InlineMath math="6 = 2 \times 3" /> で <InlineMath math="2 \mid 2" /> なので、位数 6 の群は <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> と非可換な半直積の 2 種類である。後者は <InlineMath math="S_3" /> と同型であり、Proposition 3.1-1 と一致する。</p>
                <p>(2) <InlineMath math="21 = 3 \times 7" /> で <InlineMath math="3 \mid 6" /> なので、位数 21 の群は <InlineMath math="\mathbb{Z}/21\mathbb{Z}" /> と Example 4.2-2 の非可換群の 2 種類である。</p>
                <p>(3) <InlineMath math="15 = 3 \times 5" /> で <InlineMath math="3 \nmid 4" /> なので、位数 15 の群は <InlineMath math="\mathbb{Z}/15\mathbb{Z}" /> だけである。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.3-4 (位数 <InlineMath math="2q" /> の群)</span>}>
                <p><InlineMath math="q" /> を奇素数とする。<InlineMath math="q - 1" /> は偶数なので <InlineMath math="2 \mid q - 1" /> であり、位数 <InlineMath math="2q" /> の群は <InlineMath math="\mathbb{Z}/2q\mathbb{Z}" /> と非可換な半直積の 2 種類である。<InlineMath math="(\mathbb{Z}/q\mathbb{Z})^\times" /> の位数 2 の元は <InlineMath math="x^2 = 1" /> の根のうち 1 でないもの、すなわち <InlineMath math="-1" /> だけなので、自明でない作用は <InlineMath math="\varphi_1(x) = -x" /> である。これは Example 4.2-1 (2) の半直積であり、二面体群 <InlineMath math="D_q" /> と同型である。たとえば位数 10 の群は <InlineMath math="\mathbb{Z}/10\mathbb{Z}" /> と <InlineMath math="D_5" />、位数 14 の群は <InlineMath math="\mathbb{Z}/14\mathbb{Z}" /> と <InlineMath math="D_7" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                素因数が重複しない位数ではシローの定理と半直積で分類が進みましたが、重複すると事情は大きく変わります。
            </p>

            <ContentBox type="remark" title="素因数が重複する位数の分類">
                <p>位数 8 の群は、アーベル群 <InlineMath math="\mathbb{Z}/8\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="(\mathbb{Z}/2\mathbb{Z})^3" /> と、非可換群 <InlineMath math="D_4" />、<InlineMath math="Q_8" /> の 5 種類です。位数 16 では 14 種類、位数 32 では 51 種類と、<InlineMath math="p" />-群の個数は急速に増えます。このうち <InlineMath math="Q_8" /> は、§4.2 の Remark で見たように半直積に分解できません。こうした群を理解するには、半直積より一般的な「拡大」の考え方が必要になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「位数<InlineMath math="pq" />の群の分類」を学びました。大切な点を次に整理します。続く §4.4 では「群の拡大」に進みます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{Aut}(\mathbb{Z}/n\mathbb{Z}) \cong (\mathbb{Z}/n\mathbb{Z})^\times" /> であり、自己同型は <InlineMath math="a" /> 倍写像である。</li>
                    <li><InlineMath math="H" /> の自己同型で作用を取り替えても、半直積は同型である。</li>
                    <li>素数 <InlineMath math="p < q" /> について、位数 <InlineMath math="pq" /> の群は <InlineMath math="p \nmid q - 1" /> なら巡回群だけ、<InlineMath math="p \mid q - 1" /> なら巡回群と非可換な半直積の 2 種類である。位数 <InlineMath math="2q" /> の非可換群は <InlineMath math="D_q" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
