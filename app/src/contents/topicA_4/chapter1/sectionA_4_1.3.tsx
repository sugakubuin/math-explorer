import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1, Fig1_3_2 } from '../figures/Figures';

export default function PolynomialReductionAndNPCompleteness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed"><InlineMath math="P = \mathrm{NP}" /> かどうかは、まだ分かっていません。しかし、NP の中の問題には、「この問題が効率的に解ければ、NP のすべての問題が効率的に解ける」という、特別に難しい問題があることが知られています。それが NP 完全問題です。この節では、問題の難しさを比べる道具として、還元（かんげん）を導入し、NP 完全問題を定義して、最初の例を作ります。</p>

            <p className="leading-relaxed">還元の考え方は、オートマトン理論の決定不可能性の証明で、すでに使いました。問題 A を解く方法が、問題 B を解く方法を使って作れるとき、A は B 以上には難しくありません。A の難しさを、B の難しさで測れるのです。ここでは、決定不可能性を扱ったときのような計算可能な変換ではなく、多項式時間で計算できる変換に限って、効率的に解けるかどうかを比べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式時間還元</h2>

            <p className="leading-relaxed">言語 <InlineMath math="L_1" /> の語を、言語 <InlineMath math="L_2" /> の語に、「属するかどうかを変えずに」変換できるとします。そして、その変換が効率的に計算できるとします。このとき、<InlineMath math="L_2" /> を効率的に判定できれば、<InlineMath math="L_1" /> も効率的に判定できます。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (多項式時間還元)">
                <p>関数 <InlineMath math="f : \Sigma^* \to \Sigma^*" /> が<b>多項式時間計算可能</b>であるとは、どの入力 <InlineMath math="w" /> でも、多項式時間で停止して、テープ上に <InlineMath math="f(w)" /> だけを残す機械が存在することをいう。言語 <InlineMath math="L_1, L_2" /> に対し、多項式時間計算可能な関数 <InlineMath math="f" /> で、すべての <InlineMath math="w \in \Sigma^*" /> について</p>
                <BlockMath math="w \in L_1 \iff f(w) \in L_2" />
                <p>が成り立つものが存在するとき、<InlineMath math="L_1" /> は <InlineMath math="L_2" /> に<b>多項式時間還元可能（polynomial-time reducible）</b>であるといい、<InlineMath math="L_1 \le_p L_2" /> と書く。この <InlineMath math="f" /> を<b>還元</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (独立集合問題からクリーク問題への還元)">
                <p>グラフの頂点の部分集合で、どの 2 頂点も辺で結ばれていないものを<b>独立集合（independent set）</b>という（Definition 2.2-1 で改めて定義する）。独立集合問題 INDSET は、<InlineMath math="\langle G, k \rangle" /> に対し、<InlineMath math="G" /> に大きさ <InlineMath math="k" /> の独立集合があるかを問う。グラフ <InlineMath math="G = (V, E)" /> に対し、辺の有無を入れかえたグラフ <InlineMath math="\overline{G} = (V, \overline{E})" />（<InlineMath math="\overline{E}" /> は、<InlineMath math="E" /> に属さない異なる 2 頂点の組すべて）を、<b>補グラフ</b>という。</p>
                <p className="mt-2"><InlineMath math="S \subseteq V" /> が <InlineMath math="G" /> の独立集合であることと、<InlineMath math="S" /> が <InlineMath math="\overline{G}" /> のクリークであることは、同値である。したがって、<InlineMath math="f(\langle G, k \rangle) = \langle \overline{G}, k \rangle" /> は、INDSET <InlineMath math="\le_p" /> CLIQUE の還元である。隣接行列の、対角成分以外の 0 と 1 を入れかえればよいので、<InlineMath math="O(m^2)" /> 時間で計算できる。</p>
                <p className="mt-2">Example 1.2-1 のグラフ <InlineMath math="G" /> では、<InlineMath math="\{1, 3\}" /> は独立集合である（辺 <InlineMath math="\{1,3\}" /> がない）。補グラフの辺は、<InlineMath math="E" /> に属さない <InlineMath math="10 - 6 = 4" /> 本、すなわち <InlineMath math="\{1,3\}, \{1,4\}, \{2,4\}, \{3,5\}" /> で、<InlineMath math="\{1,3\}" /> は <InlineMath math="\overline{G}" /> のクリークである。<InlineMath math="G" /> に大きさ 3 の独立集合はなく、<InlineMath math="\overline{G}" /> にも大きさ 3 のクリークはない。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>Example 1.3-1 の還元。左はグラフ <InlineMath math="G" />、右は補グラフ <InlineMath math="\overline{G}" /> で、独立集合 <InlineMath math="\{1, 3\}" />（左）が、クリーク <InlineMath math="\{1, 3\}" />（右）に対応する。</>}>
                <Fig1_3_1 />
            </Figure>

            <p className="leading-relaxed">多項式時間還元が、問題の難しさを比べる道具になることを、次の命題で確かめます。要点は、多項式時間の計算を、多項式回合成しても、多項式時間のままであることです。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (還元の性質)">
                <p><InlineMath math="L_1, L_2, L_3" /> を言語とする。</p>
                <p>(1) <InlineMath math="L_1 \le_p L_2" /> かつ <InlineMath math="L_2 \le_p L_3" /> ならば、<InlineMath math="L_1 \le_p L_3" /> である。</p>
                <p>(2) <InlineMath math="L_1 \le_p L_2" /> かつ <InlineMath math="L_2 \in P" /> ならば、<InlineMath math="L_1 \in P" /> である。</p>
                <p>(3) <InlineMath math="L_1 \le_p L_2" /> かつ <InlineMath math="L_2 \in \mathrm{NP}" /> ならば、<InlineMath math="L_1 \in \mathrm{NP}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を <InlineMath math="L_1 \le_p L_2" /> の還元とし、その計算時間を多項式 <InlineMath math="p(n)" /> で抑える。出力の長さは、ステップ数を超えないので、<InlineMath math="|f(w)| \le p(|w|)" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="g" /> を <InlineMath math="L_2 \le_p L_3" /> の還元とし、その時間を多項式 <InlineMath math="q(n)" /> で抑える。<InlineMath math="g \circ f" /> の計算には、<InlineMath math="f(w)" /> の計算で <InlineMath math="p(|w|)" />、続けて <InlineMath math="g" /> の計算で <InlineMath math="q(p(|w|))" /> のステップを使う。多項式の合成は多項式なので、<InlineMath math="g \circ f" /> は多項式時間計算可能で、<InlineMath math="w \in L_1 \iff f(w) \in L_2 \iff g(f(w)) \in L_3" /> が成り立つ。</p>
                <p className="mt-2">(2) <InlineMath math="L_2" /> の多項式時間の決定機械を <InlineMath math="M_2" /> とする。入力 <InlineMath math="w" /> に対し、<InlineMath math="f(w)" /> を計算して <InlineMath math="M_2" /> に入力し、その答えを出力する。時間は <InlineMath math="p(|w|) + q'(p(|w|))" /> で多項式である（<InlineMath math="q'" /> は <InlineMath math="M_2" /> の時間の多項式）。</p>
                <p className="mt-2">(3) <InlineMath math="V_2" /> を <InlineMath math="L_2" /> の多項式時間の検証者とする。<InlineMath math="V_1(w, c)" /> を、<InlineMath math="f(w)" /> を計算してから <InlineMath math="V_2(f(w), c)" /> を実行する機械とすれば、<InlineMath math="w \in L_1 \iff \exists c\ V_2(f(w), c) = \mathrm{acc}" /> となり、時間は (2) と同様に多項式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">還元は、「難しい問題から易しい問題へ」ではなく、「易しい問題から難しい問題へ」向かうものです。言語が <InlineMath math="P" /> に属する場合には、還元は意味を失います。次の例で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-2 (P の中では還元は自明である)">
                <p><InlineMath math="L_2 \in P" /> を、空でも全体でもない言語とし、<InlineMath math="a \in L_2" />、<InlineMath math="b \notin L_2" /> をとる。任意の <InlineMath math="L_1 \in P" /> に対し、<InlineMath math="w \in L_1" /> なら <InlineMath math="a" />、そうでなければ <InlineMath math="b" /> を出力する関数 <InlineMath math="f" /> は、<InlineMath math="L_1" /> の判定を多項式時間で行えるので、多項式時間計算可能であり、<InlineMath math="L_1 \le_p L_2" /> の還元である。具体的に、<InlineMath math="L_1 = \{0^n 1^n : n \ge 1\}" />、<InlineMath math="L_2" /> を長さが偶数の語の全体とすれば、<InlineMath math="a = 00" />、<InlineMath math="b = 0" /> が使え、<InlineMath math="f(0011) = 00" />、<InlineMath math="f(011) = 0" /> となる。このように、<InlineMath math="P" /> の言語を還元しても、難しさについての情報は何も得られない。還元が役に立つのは、<InlineMath math="P" /> に属するかどうか分からない言語を比べる場合である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">NP困難とNP完全</h2>

            <p className="leading-relaxed">還元を使って、NP の中で最も難しい言語を定義します。「NP のどの言語も、その言語に還元できる」という言語です。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (NP 困難と NP 完全)">
                <p>言語 <InlineMath math="L" /> が <b>NP 困難（NP-hard）</b>であるとは、すべての <InlineMath math="A \in \mathrm{NP}" /> について <InlineMath math="A \le_p L" /> が成り立つことをいう。<InlineMath math="L" /> が NP 困難で、かつ <InlineMath math="L \in \mathrm{NP}" /> であるとき、<InlineMath math="L" /> は <b>NP 完全（NP-complete）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (NP 完全でない言語)">
                <p>空言語 <InlineMath math="\varnothing" /> は NP 完全でない。実際、<InlineMath math="A \le_p \varnothing" /> の還元 <InlineMath math="f" /> があると、<InlineMath math="w \in A" /> ならば <InlineMath math="f(w) \in \varnothing" /> となって矛盾するので、<InlineMath math="A = \varnothing" /> である。一方、<InlineMath math="\mathrm{NP}" /> には、空でない言語（たとえば <InlineMath math="\Sigma^*" />）が属するので、<InlineMath math="\varnothing" /> は NP 困難でない。同様に、<InlineMath math="\Sigma^*" /> に還元できるのは <InlineMath math="\Sigma^*" /> だけなので、<InlineMath math="\Sigma^*" /> も NP 完全でない。NP 完全な言語は、少なくとも、語を含む言語と、含まない語をもつ言語の両方でなければならない。</p>
            </ContentBox>

            <p className="leading-relaxed">NP 完全な問題は、NP の中で最も難しいと言えます。それを裏づけるのが、次の定理です。1 つでも NP 完全な問題が効率的に解けたら、NP の問題がすべて効率的に解けるのです。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (NP 完全性の性質)">
                <p>(1) NP 完全な言語 <InlineMath math="L" /> が <InlineMath math="P" /> に属するならば、<InlineMath math="P = \mathrm{NP}" /> である。</p>
                <p>(2) <InlineMath math="L" /> が NP 完全で、<InlineMath math="L \le_p L'" /> かつ <InlineMath math="L' \in \mathrm{NP}" /> ならば、<InlineMath math="L'" /> も NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A \in \mathrm{NP}" /> とする。<InlineMath math="L" /> は NP 困難なので、<InlineMath math="A \le_p L" /> であり、<InlineMath math="L \in P" /> なので、Proposition 1.3-1 (2) により <InlineMath math="A \in P" /> である。よって <InlineMath math="\mathrm{NP} \subseteq P" /> であり、Proposition 1.2-1 の <InlineMath math="P \subseteq \mathrm{NP}" /> と合わせて、<InlineMath math="P = \mathrm{NP}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="L'" /> が NP 困難であることを示す。<InlineMath math="A \in \mathrm{NP}" /> とすると、<InlineMath math="L" /> が NP 困難なので <InlineMath math="A \le_p L" /> であり、<InlineMath math="L \le_p L'" /> と合わせて、Proposition 1.3-1 (1) により <InlineMath math="A \le_p L'" /> である。仮定により <InlineMath math="L' \in \mathrm{NP}" /> なので、<InlineMath math="L'" /> は NP 完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 1.3-1 (2) があれば、1 つ NP 完全な問題が見つかれば、あとは、その問題からの還元を作るだけで、次々に NP 完全な問題が見つかります。しかし、最初の 1 つは、NP のすべての言語から還元できることを、直接示さなければなりません。まず、人工的ですが、構成が簡単な問題で、NP 完全性を示します。</p>

            <ContentBox type="definition" title="Definition 1.3-3 (有界停止問題)">
                <p>非決定性チューリング機械 <InlineMath math="N" /> の符号を <InlineMath math="\langle N \rangle" /> と書く（A-3 オートマトン理論 の Definition 4.3-2）。<b>有界停止問題（bounded halting problem）</b>BH を、次の語の全体で定める。<InlineMath math="N" /> が <InlineMath math="t" /> ステップ以内に <InlineMath math="w" /> を受理する計算をもつときの、次の形の語である。</p>
                <BlockMath math="\langle \langle N \rangle, w, 1^t \rangle" />
                <p>ここで <InlineMath math="1^t" /> は、1 を <InlineMath math="t" /> 個並べた語（単進法で書いた <InlineMath math="t" />）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (有界停止問題の入力)">
                <p>機械 <InlineMath math="N" /> を、<InlineMath math="\delta(q_0, 0) = (q_0, 0, R)" />、<InlineMath math="\delta(q_0, \sqcup) = (q_{\mathrm{acc}}, \sqcup, R)" /> で定める。入力 <InlineMath math="w = 000" /> に対し、計算は次のとおりで、ちょうど 4 ステップで受理する。</p>
                <BlockMath math="q_0\,000 \vdash 0\,q_0\,00 \vdash 00\,q_0\,0 \vdash 000\,q_0\,\sqcup \vdash 000\sqcup\,q_{\mathrm{acc}}" />
                <p className="mt-2">したがって <InlineMath math="\langle \langle N \rangle, 000, 1^4 \rangle \in \mathrm{BH}" /> であるが、<InlineMath math="\langle \langle N \rangle, 000, 1^3 \rangle \notin \mathrm{BH}" /> である。BH の入力は、時間の上界 <InlineMath math="t" /> を単進法で書くので、長さが <InlineMath math="t" /> 以上になる。この点が、次の定理の証明で本質的に使われる。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 1.3-1 の (2) を使い始めるには、最初の NP 完全問題が必要です。有界停止問題がそれになることを示します。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (有界停止問題は NP 完全)">
                <p>BH は NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>BH <InlineMath math="\in" /> NP: 証明書を、<InlineMath math="N" /> の各ステップでの選択肢の番号の列 <InlineMath math="c" />（長さ <InlineMath math="t" /> 以下）とする。検証者は、万能チューリング機械（A-3 オートマトン理論 の Theorem 4.3-2）の方法で、<InlineMath math="N" /> の計算を <InlineMath math="c" /> に従って <InlineMath math="t" /> ステップまで再現する。1 ステップの再現は、符号 <InlineMath math="\langle N \rangle" /> を読んで遷移を探す作業で、<InlineMath math="\langle N \rangle" /> の長さの多項式の手間であり、<InlineMath math="t" /> ステップの再現は、入力の長さ（<InlineMath math="t" /> 以上）の多項式時間である。受理に至れば受理する。</p>
                <p className="mt-2">NP 困難: <InlineMath math="A \in \mathrm{NP}" /> とし、Theorem 1.2-1 により、<InlineMath math="A" /> を、時間 <InlineMath math="c_0 n^k + c_0" /> 以内で決定する非決定性の機械 <InlineMath math="N_A" /> をとる。次の関数 <InlineMath math="f" /> を考える。</p>
                <BlockMath math="f(w) = \langle \langle N_A \rangle, w, 1^{c_0 |w|^k + c_0} \rangle" />
                <p className="mt-2"><InlineMath math="\langle N_A \rangle" /> は定数の長さで、<InlineMath math="w" /> を写し、<InlineMath math="c_0|w|^k + c_0" /> 個の 1 を書くので、<InlineMath math="f" /> は多項式時間計算可能である。<InlineMath math="w \in A" /> であることは、<InlineMath math="N_A" /> が <InlineMath math="w" /> を受理する計算をもつことと同値であり、<InlineMath math="N_A" /> のどの計算も <InlineMath math="c_0|w|^k + c_0" /> ステップ以内に停止するので、それは、そのステップ数以内に受理する計算をもつことと同値、すなわち <InlineMath math="f(w) \in \mathrm{BH}" /> である。よって <InlineMath math="A \le_p \mathrm{BH}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.3-2" caption={<><InlineMath math="P" />、NP、NP 完全の関係。<InlineMath math="P \ne \mathrm{NP}" /> ならば左のように NP 完全問題は <InlineMath math="P" /> の外にあり、<InlineMath math="P = \mathrm{NP}" /> ならば右のようにすべてが重なる（Theorem 1.3-1）。</>}>
                <Fig1_3_2 />
            </Figure>

            <p className="leading-relaxed">Theorem 1.3-2 の証明は、「NP の言語は、時間の上界つきの停止問題を解く」という、定義をそのまま言い直しただけなので、BH が NP 完全であることは、ほとんど自明です。しかし、BH は、機械そのものを入力とする、人工的な問題です。次の節では、論理式の充足可能性という、機械に言及しない自然な問題が NP 完全であることを示します。</p>

            <ContentBox type="remark" title="NP 完全問題が重要な理由">
                <p>NP 完全問題は、実用上も、理論上も、特別な意味をもちます。実用上は、巡回セールスマン問題、時間割の作成、論理回路の検証など、重要な問題の多くが NP 完全であることが示されています。1 つの NP 完全問題を効率的に解く方法が見つかれば、その結果を使って、これらすべてが効率的に解けるので、これほど多くの問題に、誰も効率的な方法を見つけられていないという事実は、<InlineMath math="P \ne \mathrm{NP}" /> の強い状況証拠だと考えられています。</p>
                <p className="mt-2">理論上は、<InlineMath math="P \ne \mathrm{NP}" /> の場合に、Figure 1.3-2 の左の図のように、NP 完全な問題が、<InlineMath math="P" /> の外にあることが分かります。さらに、第 4 章で示すラドナーの定理によれば、<InlineMath math="P \ne \mathrm{NP}" /> ならば、NP の中に、<InlineMath math="P" /> にも NP 完全にも属さない問題も存在します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、問題の難しさを比べる道具が整いました。次の節で、最初の自然な NP 完全問題を証明します。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多項式時間還元 <InlineMath math="L_1 \le_p L_2" /> は、<InlineMath math="w \in L_1 \iff f(w) \in L_2" /> をみたす多項式時間計算可能な <InlineMath math="f" /> である（Definition 1.3-1）。推移的で、<InlineMath math="P" /> と NP に関して下向きに保たれる（Proposition 1.3-1）。</li>
                    <li>NP 困難は、NP のすべての言語が還元できること、NP 完全は、それに加えて NP に属することである（Definition 1.3-2）。</li>
                    <li>NP 完全な言語が <InlineMath math="P" /> に属すれば <InlineMath math="P = \mathrm{NP}" /> であり、NP 完全な言語から NP の言語への還元があれば、後者も NP 完全である（Theorem 1.3-1）。</li>
                    <li>有界停止問題 BH は NP 完全である（Theorem 1.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
