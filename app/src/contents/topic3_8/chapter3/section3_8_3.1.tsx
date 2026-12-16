import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CauchysTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ラグランジュの定理（2-8 群論I の Theorem 3.2-1）によれば、部分群の位数や元の位数は群の位数の約数です。では逆に、群の位数の約数 <InlineMath math="d" /> に対して、位数 <InlineMath math="d" /> の元や部分群は必ず存在するでしょうか。一般には存在しません。しかし <InlineMath math="d" /> が素数なら、位数 <InlineMath math="d" /> の元が必ず存在します。これがコーシーの定理です。この章では、コーシーの定理を出発点に、素数冪位数の部分群の存在と個数を述べるシローの定理へと進み、有限群の構造を解析します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシーの定理の主張と証明</h2>

            <p className="leading-relaxed">
                証明には第 1 章の作用の方法を使います。積が単位元になる元の組を巡回的にずらす作用を考え、<InlineMath math="p" />-群の作用の不動点についての Proposition 1.4-1 を適用します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (コーシーの定理)">
                <p>有限群 <InlineMath math="G" /> の位数を素数 <InlineMath math="p" /> が割り切るなら、<InlineMath math="G" /> は位数 <InlineMath math="p" /> の元をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>集合</p>
                <BlockMath math="X = \{(a_1, \ldots, a_p) \in G^p \mid a_1a_2 \cdots a_p = e\}" />
                <p>を考える。<InlineMath math="a_1, \ldots, a_{p-1}" /> を任意に選ぶと、<InlineMath math="a_p = (a_1 \cdots a_{p-1})^{-1}" /> がただ 1 つに決まるので、<InlineMath math="|X| = |G|^{p-1}" /> であり、これは <InlineMath math="p" /> の倍数である。</p>
                <p className="mt-4"><InlineMath math="(a_1, \ldots, a_p) \in X" /> なら、<InlineMath math="a_2 \cdots a_pa_1 = a_1^{-1}(a_1 \cdots a_p)a_1 = e" /> なので、巡回的なずらし <InlineMath math="(a_1, a_2, \ldots, a_p) \mapsto (a_2, \ldots, a_p, a_1)" /> は <InlineMath math="X" /> をそれ自身に移す。これを <InlineMath math="p" /> 回繰り返すと元に戻るので、<InlineMath math="\overline{k} \in \mathbb{Z}/p\mathbb{Z}" /> を <InlineMath math="k" /> 回のずらしとして作用させると、<InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> の <InlineMath math="X" /> への作用が得られる。</p>
                <p className="mt-4"><InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> は <InlineMath math="p" />-群なので、Proposition 1.4-1 より、すべてのずらしで固定される組の個数は <InlineMath math="|X| \equiv 0 \pmod p" /> を満たす。1 回のずらしで固定される組は、すべての成分が等しい組 <InlineMath math="(a, a, \ldots, a)" /> であり、これが <InlineMath math="X" /> に属する条件は <InlineMath math="a^p = e" /> である。<InlineMath math="(e, \ldots, e)" /> はそのような組なので個数は 1 以上であり、<InlineMath math="p" /> の倍数なので <InlineMath math="p" /> 以上、とくに 2 以上である。よって <InlineMath math="a \neq e" /> かつ <InlineMath math="a^p = e" /> となる <InlineMath math="a" /> が存在する。<InlineMath math="a" /> の位数は <InlineMath math="p" /> の約数で 1 でないので、素数 <InlineMath math="p" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                身近な群で確かめておきます。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-1 (対称群 <InlineMath math="S_4" /> の場合)</span>}>
                <p><InlineMath math="|S_4| = 24 = 2^3 \times 3" /> を割り切る素数は 2 と 3 である。コーシーの定理のとおり、互換 <InlineMath math="(1\,2)" /> は位数 2、3-巡回置換 <InlineMath math="(1\,2\,3)" /> は位数 3 の元である。一方、<InlineMath math="4 \mid 24" /> だが <InlineMath math="8 \mid 24" /> でもあるのに、位数 8 の元は存在しない（置換の位数は巡回置換の長さの最小公倍数（2-8 群論I の Proposition 7.1-2）で、<InlineMath math="S_4" /> では最大 4）。コーシーの定理が素数に限られることがわかる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (ラグランジュの定理の逆は成り立たない)">
                <p><InlineMath math="|A_4| = 12" /> であり、6 は 12 の約数であるが、<InlineMath math="A_4" /> は位数 6 の部分群をもたない（2-8 群論I の Proposition 7.2-3）。それでもコーシーの定理により、位数 2 の元 <InlineMath math="(1\,2)(3\,4)" /> と位数 3 の元 <InlineMath math="(1\,2\,3)" /> は存在する。部分群の存在について一般に言えるのは素数冪の場合であり、それが §3.3 のシローの定理である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシーの定理の応用</h2>

            <p className="leading-relaxed">
                コーシーの定理から、<InlineMath math="p" />-群（Definition 1.4-1）を元の位数で特徴づけることができます。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 3.1-1 (<InlineMath math="p" />-群の特徴づけ)</span>}>
                <p>有限群 <InlineMath math="G" /> が <InlineMath math="p" />-群であるための必要十分条件は、すべての元の位数が <InlineMath math="p" /> の冪であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|G| = p^k" /> なら、ラグランジュの定理より各元の位数は <InlineMath math="p^k" /> の約数、すなわち <InlineMath math="p" /> の冪である。逆に、すべての元の位数が <InlineMath math="p" /> の冪であるとする。<InlineMath math="p" /> と異なる素数 <InlineMath math="q" /> が <InlineMath math="|G|" /> を割り切れば、Theorem 3.1-1 より位数 <InlineMath math="q" /> の元が存在し、仮定に反する。よって <InlineMath math="|G|" /> の素因数は <InlineMath math="p" /> だけであり、<InlineMath math="G" /> は <InlineMath math="p" />-群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                コーシーの定理は、小さい位数の群を分類する出発点にもなります。位数 5 以下の群の分類は基本的な結果です（2-8 群論I の Corollary 3.3-1）。次は位数 6 です。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (位数 6 の群)">
                <p>位数 6 の群は、巡回群 <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> または対称群 <InlineMath math="S_3" /> と同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|G| = 6" /> とする。Theorem 3.1-1 より、位数 3 の元 <InlineMath math="a" /> と位数 2 の元 <InlineMath math="b" /> がある。<InlineMath math="N = \langle a \rangle" /> は指数 2 の部分群なので正規部分群である（2-8 群論I の Proposition 3.4-2）。<InlineMath math="b \notin N" /> なので <InlineMath math="G = N \cup bN" /> であり、<InlineMath math="G" /> の元は <InlineMath math="a^ib^j" />（<InlineMath math="0 \leq i \leq 2" />、<InlineMath math="0 \leq j \leq 1" />）とただ 1 通りに書ける。<InlineMath math="N" /> の正規性より <InlineMath math="bab^{-1} \in N" /> で、その位数は 3 なので、<InlineMath math="bab^{-1} = a" /> または <InlineMath math="bab^{-1} = a^2 = a^{-1}" /> である。</p>
                <p className="mt-4">(i) <InlineMath math="bab^{-1} = a" /> の場合：<InlineMath math="ab = ba" /> なので <InlineMath math="G" /> はアーベル群である。<InlineMath math="ab" /> の位数は、可換で位数が互いに素な元の積として <InlineMath math="3 \times 2 = 6" /> である（2-8 群論I の Proposition 2.3-4）。よって <InlineMath math="G" /> は巡回群で、<InlineMath math="G \cong \mathbb{Z}/6\mathbb{Z}" /> である。</p>
                <p className="mt-4">(ii) <InlineMath math="bab^{-1} = a^{-1}" /> の場合：<InlineMath math="ba = a^{-1}b" />、したがって <InlineMath math="b^ja^k = a^{(-1)^jk}b^j" /> であり、積は</p>
                <BlockMath math="a^ib^j \cdot a^kb^l = a^{i + (-1)^jk}\,b^{j + l}" />
                <p>で決まる（指数は <InlineMath math="a" /> について 3 を法、<InlineMath math="b" /> について 2 を法とする）。<InlineMath math="S_3" /> でも <InlineMath math="\alpha = (1\,2\,3)" />、<InlineMath math="\beta = (1\,2)" /> は位数 3 と 2 で、<InlineMath math="\beta\alpha\beta^{-1} = (2\,1\,3) = \alpha^{-1}" /> なので（2-8 群論I の Proposition 7.1-4）、同じ議論により <InlineMath math="S_3" /> の元は <InlineMath math="\alpha^i\beta^j" /> とただ 1 通りに書け、積は同じ規則で決まる。よって <InlineMath math="a^ib^j \mapsto \alpha^i\beta^j" /> は積を保つ全単射であり、<InlineMath math="G \cong S_3" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                位数 6 の既知の群が、どちらの場合にあたるかを確かめます。
            </p>

            <ContentBox type="example" title="Example 3.1-3 (位数 6 の群の判定)">
                <p>(1) 二面体群 <InlineMath math="D_3" /> で <InlineMath math="a = r" />（位数 3）、<InlineMath math="b = s" />（位数 2）とすると、<InlineMath math="srs^{-1} = r^{-1}" />（2-8 群論I の Proposition 7.3-1）なので場合 (ii) にあたり、<InlineMath math="D_3 \cong S_3" /> である。</p>
                <p>(2) <InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" /> はアーベル群なので場合 (i) にあたり、<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> と同型である。これは 2-8 群論I の Theorem 5.3-2 とも一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここで用いた証明は、作用を使う方法の典型例です。
            </p>

            <ContentBox type="remark" title="コーシーの定理と作用による証明">
                <p>この定理は、コーシー（1845 年）が置換群の研究の中で証明しました。ここで紹介した、積が単位元となる組に巡回シフトを作用させる短い証明は、マッケイ（1959 年）によるものです。群の位数についての帰納法や類等式を使う古典的な証明に比べ、作用と <InlineMath math="p" /> を法とした数え上げだけで完結しているのが特徴です。同じ発想、すなわち「うまい集合に <InlineMath math="p" />-群を作用させ、不動点を数える」という方法は、次の §3.2 と §3.3 でも繰り返し使われます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「コーシーの定理」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「シロー部分群」を扱います。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コーシーの定理：素数 <InlineMath math="p" /> が <InlineMath math="|G|" /> を割り切れば、位数 <InlineMath math="p" /> の元が存在する。証明は積が <InlineMath math="e" /> となる組への巡回シフトの作用による。</li>
                    <li>ラグランジュの定理の逆は一般には成り立たない（<InlineMath math="A_4" /> は位数 6 の部分群をもたない）。</li>
                    <li>有限群が <InlineMath math="p" />-群であることは、すべての元の位数が <InlineMath math="p" /> の冪であることと同値である。</li>
                    <li>位数 6 の群は <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> か <InlineMath math="S_3" /> と同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
