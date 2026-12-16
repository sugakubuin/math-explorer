import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FiniteGroupClassification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                シローの定理の真価は、群の位数という 1 つの整数から、群の構造について多くのことを引き出せる点にあります。この節では 2 種類の応用を見ます。1 つは、ある位数の群が単純群（2-8 群論I の Definition 4.3-1）でないこと、すなわち自明でない真の正規部分群をもつことの証明です。もう 1 つは、ある位数の群が巡回群しかないことの証明です。どちらも、<InlineMath math="n_p" /> の制約（Theorem 3.3-3）と、正規なシロー部分群の判定（Corollary 3.3-1）が鍵になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単純でないことの証明</h2>

            <p className="leading-relaxed">
                シロー <InlineMath math="p" />-部分群 <InlineMath math="P" /> について <InlineMath math="n_p = 1" /> が示せれば、<InlineMath math="P" /> は正規部分群です。<InlineMath math="P" /> が <InlineMath math="\{e\}" /> でも <InlineMath math="G" /> 全体でもなければ、<InlineMath math="G" /> は単純群でないことがわかります。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 3.4-1 (位数 <InlineMath math="pq" /> の群は単純でない)</span>}>
                <p><InlineMath math="p < q" /> を素数とし、<InlineMath math="|G| = pq" /> とする。このとき <InlineMath math="G" /> のシロー <InlineMath math="q" />-部分群はただ 1 つで正規部分群であり、<InlineMath math="G" /> は単純群でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.3-3 より <InlineMath math="n_q" /> は <InlineMath math="p" /> の約数なので <InlineMath math="n_q \in \{1, p\}" /> であり、<InlineMath math="n_q \equiv 1 \pmod q" /> である。<InlineMath math="1 < p < q" /> なので <InlineMath math="p \not\equiv 1 \pmod q" /> であり、<InlineMath math="n_q = 1" /> である。Corollary 3.3-1 より、シロー <InlineMath math="q" />-部分群 <InlineMath math="Q" /> は正規部分群である。<InlineMath math="|Q| = q" /> は 1 でも <InlineMath math="pq" /> でもないので、<InlineMath math="G" /> は単純群でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                同じ論法は、<InlineMath math="pq" /> の形でない位数にも使えます。
            </p>

            <ContentBox type="example" title="Example 3.4-1 (位数 20 の群)">
                <p><InlineMath math="|G| = 20 = 2^2 \times 5" /> とする。<InlineMath math="n_5" /> は 4 の約数で <InlineMath math="n_5 \equiv 1 \pmod 5" /> なので、<InlineMath math="1, 2, 4" /> のうち条件を満たす <InlineMath math="n_5 = 1" /> だけが可能である。よってシロー 5-部分群（位数 5）は正規部分群であり、位数 20 の群は単純群でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                素因数の 1 つが 2 乗になる場合は、<InlineMath math="n_p" /> の制約だけでは決まらないことがあり、元の個数を数える議論が必要になります。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 3.4-2 (位数 <InlineMath math="p^2q" /> の群は単純でない)</span>}>
                <p><InlineMath math="p, q" /> を相異なる素数とし、<InlineMath math="|G| = p^2q" /> とする。このとき <InlineMath math="G" /> はシロー <InlineMath math="p" />-部分群かシロー <InlineMath math="q" />-部分群のどちらかを正規部分群としてもち、単純群でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(i) <InlineMath math="q < p" /> の場合：<InlineMath math="n_p" /> は <InlineMath math="q" /> の約数なので <InlineMath math="n_p \in \{1, q\}" /> である。<InlineMath math="1 < q < p" /> より <InlineMath math="q \not\equiv 1 \pmod p" /> なので <InlineMath math="n_p = 1" /> である。</p>
                <p className="mt-4">(ii) <InlineMath math="p < q" /> の場合：<InlineMath math="n_q" /> は <InlineMath math="p^2" /> の約数なので <InlineMath math="n_q \in \{1, p, p^2\}" /> であり、<InlineMath math="n_q \equiv 1 \pmod q" /> である。<InlineMath math="1 < p < q" /> より <InlineMath math="n_q \neq p" /> である。<InlineMath math="n_q = 1" /> なら証明は終わる。<InlineMath math="n_q = p^2" /> とすると、<InlineMath math="q" /> は <InlineMath math="p^2 - 1 = (p - 1)(p + 1)" /> を割り切る。<InlineMath math="0 < p - 1 < q" /> なので <InlineMath math="q \nmid p - 1" /> であり、<InlineMath math="q" /> は素数なので <InlineMath math="q \mid p + 1" /> である。<InlineMath math="p < q \leq p + 1" /> より <InlineMath math="q = p + 1" /> であり、連続する 2 つの素数なので <InlineMath math="p = 2" />、<InlineMath math="q = 3" />、<InlineMath math="|G| = 12" />、<InlineMath math="n_3 = 4" /> である。</p>
                <p className="mt-4">このとき、位数 3 の部分群 4 つは、どの 2 つも共通部分が（素数位数の群の部分群なので）<InlineMath math="\{e\}" /> であり、位数 3 の元をそれぞれ 2 個ずつ含む。よって位数 3 の元はちょうど <InlineMath math="4 \times 2 = 8" /> 個あり、それ以外の元は <InlineMath math="12 - 8 = 4" /> 個である。シロー 2-部分群は位数 4 で、位数 3 の元を含まないので、この 4 個の元の集合に含まれ、位数が等しいのでそれに一致する。よってシロー 2-部分群はただ 1 つで <InlineMath math="n_2 = 1" /> である。</p>
                <p className="mt-4">いずれの場合も、あるシロー部分群が正規部分群であり（Corollary 3.3-1）、その位数は <InlineMath math="p^2" /> か <InlineMath math="q" /> で 1 でも <InlineMath math="|G|" /> でもないので、<InlineMath math="G" /> は単純群でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の中の位数 12 の場合が、実際に起こることを <InlineMath math="A_4" /> で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 3.4-2 (<InlineMath math="A_4" /> における元の数え上げ)</span>}>
                <p><InlineMath math="A_4" /> では <InlineMath math="n_3 = 4" /> であり（Example 3.2-1 (2)）、位数 3 の元は 3-巡回置換の 8 個である。残りの 4 個の元は <InlineMath math="e" /> と型 <InlineMath math="(2, 2)" /> の 3 つの置換で、これらはちょうど <InlineMath math="V_4" /> をなす。<InlineMath math="V_4" /> がただ 1 つのシロー 2-部分群で、正規部分群である。<InlineMath math="A_4" /> は、シロー 3-部分群が正規でない場合（<InlineMath math="n_3 \neq 1" />）の例になっている。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (位数 30 の群)">
                <p><InlineMath math="|G| = 30 = 2 \times 3 \times 5" /> とする。<InlineMath math="n_5" /> は 6 の約数で 5 を法として 1 なので <InlineMath math="n_5 \in \{1, 6\}" />、<InlineMath math="n_3" /> は 10 の約数で 3 を法として 1 なので <InlineMath math="n_3 \in \{1, 10\}" /> である。<InlineMath math="n_5 = 6" /> かつ <InlineMath math="n_3 = 10" /> と仮定すると、Proposition 3.4-2 の証明と同様に、位数 5 の元が <InlineMath math="6 \times 4 = 24" /> 個、位数 3 の元が <InlineMath math="10 \times 2 = 20" /> 個あることになり、合計 44 個が <InlineMath math="|G| = 30" /> を超えて矛盾する。よって <InlineMath math="n_5 = 1" /> または <InlineMath math="n_3 = 1" /> であり、位数 30 の群は単純群でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">巡回群になる位数</h2>

            <p className="leading-relaxed">
                2 つのシロー部分群がどちらも正規なら、群の構造はさらに強く決まります。正規部分群どうしで共通部分が自明なら、その元どうしは可換になるからです。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (巡回群しかない位数)">
                <p><InlineMath math="p < q" /> を素数とし、<InlineMath math="p \nmid q - 1" /> とする。このとき位数 <InlineMath math="pq" /> の群は巡回群 <InlineMath math="\mathbb{Z}/pq\mathbb{Z}" /> と同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P" />、<InlineMath math="Q" /> をそれぞれシロー <InlineMath math="p" />-部分群、シロー <InlineMath math="q" />-部分群とする。Proposition 3.4-1 より <InlineMath math="Q" /> は正規部分群である。<InlineMath math="n_p" /> は <InlineMath math="q" /> の約数で <InlineMath math="n_p \equiv 1 \pmod p" /> である。<InlineMath math="n_p = q" /> なら <InlineMath math="p \mid q - 1" /> となり仮定に反するので、<InlineMath math="n_p = 1" /> であり、<InlineMath math="P" /> も正規部分群である。</p>
                <p className="mt-4"><InlineMath math="P \cap Q" /> は <InlineMath math="P" /> と <InlineMath math="Q" /> の部分群なので、その位数は <InlineMath math="p" /> と <InlineMath math="q" /> の公約数、すなわち 1 であり、<InlineMath math="P \cap Q = \{e\}" /> である。<InlineMath math="a \in P" />、<InlineMath math="b \in Q" /> について、交換子を 2 通りにくくると</p>
                <BlockMath math="\begin{aligned} aba^{-1}b^{-1} &= (aba^{-1})\,b^{-1} \in Q, \\ aba^{-1}b^{-1} &= a\,(ba^{-1}b^{-1}) \in P \end{aligned}" />
                <p>である（<InlineMath math="Q" /> と <InlineMath math="P" /> の正規性による）。よって交換子は <InlineMath math="P \cap Q = \{e\}" /> に属し、<InlineMath math="ab = ba" /> である。</p>
                <p className="mt-4"><InlineMath math="P = \langle a \rangle" />、<InlineMath math="Q = \langle b \rangle" /> とすると、<InlineMath math="a, b" /> は可換で位数 <InlineMath math="p, q" /> は互いに素なので、<InlineMath math="ab" /> の位数は <InlineMath math="pq = |G|" /> である（2-8 群論I の Proposition 2.3-4）。よって <InlineMath math="G" /> は巡回群であり、2-8 群論I の Theorem 5.3-1 より <InlineMath math="G \cong \mathbb{Z}/pq\mathbb{Z}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定理の条件を具体的な位数で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.4-4 (位数 15、33、35、21)">
                <p>(1) <InlineMath math="15 = 3 \times 5" /> で <InlineMath math="3 \nmid 4" />、<InlineMath math="33 = 3 \times 11" /> で <InlineMath math="3 \nmid 10" />、<InlineMath math="35 = 5 \times 7" /> で <InlineMath math="5 \nmid 6" /> なので、Theorem 3.4-1 より位数 15、33、35 の群はすべて巡回群である。</p>
                <p>(2) <InlineMath math="21 = 3 \times 7" /> では <InlineMath math="3 \mid 6" /> なので、定理は使えない。実際、位数 21 の非可換群が存在する（Example 4.2-2）。同様に <InlineMath math="6 = 2 \times 3" /> では <InlineMath math="2 \mid 2" /> であり、非可換な <InlineMath math="S_3" /> が存在する。<InlineMath math="p \mid q - 1" /> の場合の分類は、半直積を使って §4.3 で行う。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の議論は、有限単純群を探す研究の出発点でもありました。
            </p>

            <ContentBox type="remark" title="小さい単純群と有限単純群の分類">
                <p>この節のような議論を積み重ねると、位数 60 未満の群で単純群になるのは素数位数の巡回群だけであることが示せます。最小の非可換単純群は位数 60 の交代群 <InlineMath math="A_5" />（2-8 群論I の Theorem 7.2-1）です。有限単純群は、素数位数の巡回群、交代群 <InlineMath math="A_n" />（<InlineMath math="n \geq 5" />）、リー型の群と呼ばれる行列群の系列、および 26 個の散在型単純群に分類されることが知られています。この分類定理は 20 世紀後半の多くの数学者の共同作業による、数万ページにわたる証明の成果です。第 6 章で見るように、有限群は単純群を「組み立てた」ものなので、単純群は有限群の素数のような存在です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「有限群の分類への応用」を学びました。大切な点を次に整理します。続く §3.5 では「移送写像」に進みます。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n_p = 1" /> を示せれば、シロー <InlineMath math="p" />-部分群は正規であり、群は単純でない。</li>
                    <li>位数 <InlineMath math="pq" />（<InlineMath math="p < q" />）の群では、シロー <InlineMath math="q" />-部分群が正規である。位数 <InlineMath math="p^2q" /> や 30 の群も、元の個数を数える議論を加えると単純でないことがわかる。</li>
                    <li><InlineMath math="p < q" />、<InlineMath math="p \nmid q - 1" /> なら、位数 <InlineMath math="pq" /> の群は巡回群だけである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
