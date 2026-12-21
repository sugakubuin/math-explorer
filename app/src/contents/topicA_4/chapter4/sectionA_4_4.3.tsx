import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function OraclesAndRelativization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">P と NP が異なるかどうかは、対角化で示せないでしょうか。階層定理（§4.1）の証明は、機械を一つ一つ調べて、答えを反転する対角化でした。この種の議論は、機械が「ブラックボックス」にアクセスできるように拡張しても、そのまま成り立ちます。もし、P と NP の問題が、そうした議論で解けるならば、ブラックボックスの中身が何であっても、同じ答えになるはずです。この節では、そうはならないことを示して、対角化だけでは P と NP の問題が解けないことを、数学的に明らかにします。</p>

            <p className="leading-relaxed">ブラックボックスを表す道具が、オラクルです。オラクルは、ある言語 <InlineMath math="A" /> を判定する、「神託」を与える装置で、機械は、1 ステップで、「この語は <InlineMath math="A" /> に属するか」と尋ねて、答えを得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オラクル機械</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (オラクル機械、P^A、NP^A)">
                <p>言語 <InlineMath math="A \subseteq \{0, 1\}^*" /> に対する<b>オラクル機械</b>とは、通常のチューリング機械に、<b>オラクルテープ</b>と呼ばれる専用のテープと、3 つの特別な状態 <InlineMath math="q_?" />（質問）、<InlineMath math="q_{\mathrm{yes}}" />、<InlineMath math="q_{\mathrm{no}}" /> を加えたものである。機械が、オラクルテープに書いた語を <InlineMath math="y" /> として、状態 <InlineMath math="q_?" /> に入ると、次の 1 ステップで、<InlineMath math="y \in A" /> ならば状態 <InlineMath math="q_{\mathrm{yes}}" /> に、<InlineMath math="y \notin A" /> ならば状態 <InlineMath math="q_{\mathrm{no}}" /> に移る（オラクルテープは、空になる）。</p>
                <p>オラクル <InlineMath math="A" /> を使う、多項式時間の決定性（非決定性）オラクル機械で判定できる言語の全体を、<InlineMath math="P^A" />（<InlineMath math="\mathrm{NP}^A" />）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (SAT をオラクルにする)">
                <p>オラクルを SAT とする。<InlineMath math="L \in \mathrm{NP}" /> ならば、Theorem 1.4-1 により、多項式時間で計算できる関数 <InlineMath math="w \mapsto \varphi_w" /> があって、<InlineMath math="w \in L \iff \varphi_w \in \mathrm{SAT}" /> である。そこで、オラクル機械は、入力 <InlineMath math="w" /> から <InlineMath math="\varphi_w" /> を作って、オラクルテープに書き、1 回だけ質問して、答えが <InlineMath math="q_{\mathrm{yes}}" /> ならば受理する。これは、<InlineMath math="L \in P^{\mathrm{SAT}}" /> を示している。</p>
                <p className="mt-2">答えを反転して、<InlineMath math="q_{\mathrm{no}}" /> のときに受理するようにすれば、<InlineMath math="\overline{L}" /> を判定できる。したがって、<InlineMath math="\mathrm{NP} \subseteq P^{\mathrm{SAT}}" /> かつ <InlineMath math="\text{co-NP} \subseteq P^{\mathrm{SAT}}" /> である。たとえば、充足不可能性の言語 UNSAT は、SAT の答えを反転して、1 回の質問で判定できる。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>Example 4.3-1 のオラクル機械。入力 <InlineMath math="w" /> から作った <InlineMath math="\varphi_w" /> をオラクルテープに書いて、オラクル SAT に 1 回質問し、答え（はい／いいえ）で受理か拒否かを決める。</>}>
                <Fig4_3_1 />
            </Figure>

            <p className="leading-relaxed">オラクルが多項式時間で計算できる言語であれば、質問をそのまま、自分で計算すればよいので、オラクルは役に立ちません。一方、オラクルが十分に強いと、P と NP の違いも、なくなってしまいます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (オラクルと P、NP、PSPACE)">
                <p>次が成り立つ。</p>
                <p>(1) どの言語 <InlineMath math="A" /> についても、<InlineMath math="P \subseteq P^A" /> かつ <InlineMath math="\mathrm{NP} \subseteq \mathrm{NP}^A" /> である。</p>
                <p>(2) <InlineMath math="A \in P" /> ならば、<InlineMath math="P^A = P" /> かつ <InlineMath math="\mathrm{NP}^A = \mathrm{NP}" /> である。</p>
                <p>(3) <InlineMath math="A = \mathrm{TQBF}" /> ならば、<InlineMath math="P^A = \mathrm{NP}^A = \mathrm{PSPACE}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) オラクルを使わない機械は、オラクルを使うオラクル機械の特別な場合である。</p>
                <p className="mt-2">(2) <InlineMath math="A \in P" /> とする。オラクル機械の質問を、<InlineMath math="A" /> を判定する多項式時間の機械の実行に置き換える。質問の語の長さは、元の機械の時間以下なので、置き換えた計算も、多項式時間である。よって <InlineMath math="P^A \subseteq P" /> と <InlineMath math="\mathrm{NP}^A \subseteq \mathrm{NP}" /> が従い、(1) と合わせて等号が成り立つ。</p>
                <p className="mt-2">(3) 任意の <InlineMath math="L \in \mathrm{PSPACE}" /> について、Theorem 3.3-1 により、<InlineMath math="L \le_p \mathrm{TQBF}" /> である。還元を計算して、TQBF に 1 回質問すれば、<InlineMath math="L \in P^{\mathrm{TQBF}}" /> である。よって <InlineMath math="\mathrm{PSPACE} \subseteq P^{\mathrm{TQBF}} \subseteq \mathrm{NP}^{\mathrm{TQBF}}" /> である。逆に、<InlineMath math="L \in \mathrm{NP}^{\mathrm{TQBF}}" /> とし、<InlineMath math="L" /> を判定する多項式時間のオラクル機械を <InlineMath math="N" /> とする。<InlineMath math="N" /> の計算の長さは <InlineMath math="p(n)" /> 以下で、質問の語の長さも <InlineMath math="p(n)" /> 以下である。決定性の機械が、<InlineMath math="N" /> の非決定的な選択の列（長さ <InlineMath math="p(n)" />）を、1 つずつ辞書式順序で作り、それぞれについて <InlineMath math="N" /> を模倣する。質問があったら、Proposition 3.3-1 の、空間 <InlineMath math="\mathrm{poly}(p(n))" /> のアルゴリズムで答える。領域は、選択の列ごと、質問ごとに使い回せるので、全体の空間は多項式である。よって <InlineMath math="\mathrm{NP}^{\mathrm{TQBF}} \subseteq \mathrm{PSPACE}" /> で、3 つの包含関係が一周して、等号が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">NP の機械をオラクルで模倣するとき、「受理する計算経路があるか」という NP の質問を、1 ビットずつ決めていくことで、経路そのものを見つけられます。この手順を、小さな例で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-2 (オラクルによる NP 機械の模倣)">
                <p>NP 機械 <InlineMath math="N" /> が、入力 <InlineMath math="w" /> で、3 ビットの選択の列 <InlineMath math="c_1 c_2 c_3" /> を選ぶとする。受理する経路が、<InlineMath math="101" /> だけだとする。質問「先頭が <InlineMath math="u" /> である受理経路があるか」は、NP の問題なので、Example 4.3-1 により、SAT への 1 回の質問に直せる。</p>
                <p className="mt-2">経路は、次のように 1 ビットずつ決まる。空の接頭辞に対する質問は「はい」（受理経路がある）。<InlineMath math="c_1 = 0" /> の質問は「いいえ」なので <InlineMath math="c_1 = 1" /> と決める。<InlineMath math="10" /> への質問は「はい」で、<InlineMath math="c_2 = 0" /> と決まる。<InlineMath math="100" /> への質問は「いいえ」なので <InlineMath math="c_3 = 1" /> と決まり、<InlineMath math="101" /> が見つかる。質問は 4 回で、各ビットについて、一方の値が「いいえ」ならば、他方に決まる。したがって、選択の列の長さ 3 に対して、質問は高々 <InlineMath math="3 + 1" /> 回で済む。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベイカー＝ギル＝ソロヴェイの定理</h2>

            <p className="leading-relaxed">オラクルの選び方で、P と NP の関係が変わることを示します。そのために、「オラクルの中に、長さ <InlineMath math="n" /> の語があるかどうか」を、判定する問題を用意します。</p>

            <ContentBox type="definition" title="Definition 4.3-2 (オラクル B に対する言語 U_B)">
                <p>言語 <InlineMath math="B \subseteq \{0, 1\}^*" /> に対して、次の言語を <InlineMath math="U_B" /> とする。</p>
                <BlockMath math="U_B = \{\, 1^n \mid B \text{ に長さ } n \text{ の語が少なくとも 1 つ属する} \,\}" />
                <p>非決定性の機械は、長さ <InlineMath math="n" /> の語 <InlineMath math="y" /> を 1 つ推測して、オラクル <InlineMath math="B" /> に質問すれば、<InlineMath math="1^n \in U_B" /> を確かめられる。よって、すべての <InlineMath math="B" /> について、<InlineMath math="U_B \in \mathrm{NP}^B" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-3 (U_B の元の確かめ方)">
                <p><InlineMath math="B" /> の長さ 4 以下の語を決める。長さ 1 の語は <InlineMath math="0 \in B" />、長さ 2 の語は 0 個、長さ 3 の語は <InlineMath math="110 \in B" />、長さ 4 の語は 0 個とする。このとき、<InlineMath math="1^1 \in U_B" />（<InlineMath math="0 \in B" />）、<InlineMath math="1^2 \notin U_B" />、<InlineMath math="1^3 \in U_B" />（<InlineMath math="110 \in B" />）、<InlineMath math="1^4 \notin U_B" /> である。</p>
                <p className="mt-2">決定性の機械が <InlineMath math="1^3 \in U_B" /> を確かめるには、長さ 3 の 8 個の語に、順に質問する必要がある。8 個すべてに質問して、はじめて、「<InlineMath math="110" /> だけが属する」と分かる。長さ <InlineMath math="n" /> では <InlineMath math="2^n" /> 個の質問が必要で、多項式時間の機械は、質問できる語が、全体の一部に限られる。この「質問しきれない語」が、次の定理で、対角化に使われる。</p>
            </ContentBox>

            <p className="leading-relaxed">この言語を使って、ベイカー、ギル、ソロヴェイは、P と NP の関係が、オラクルで、2 通りに変わることを示しました。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (ベイカー＝ギル＝ソロヴェイの定理)">
                <p>次の 2 つのオラクルが存在する。</p>
                <p>(1) <InlineMath math="P^A = \mathrm{NP}^A" /> となるオラクル <InlineMath math="A" />。</p>
                <p>(2) <InlineMath math="P^B \ne \mathrm{NP}^B" /> となるオラクル <InlineMath math="B" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A = \mathrm{TQBF}" /> とすればよい。Proposition 4.3-1 (3) により、<InlineMath math="P^A = \mathrm{NP}^A = \mathrm{PSPACE}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="U_B \notin P^B" /> となる <InlineMath math="B" /> を、段階的に作る。多項式時間の決定性オラクル機械を、番号 <InlineMath math="i = 1, 2, \ldots" /> で並べる。すべての機械が無限回現れるようにして、<InlineMath math="M_i" /> は、<InlineMath math="i \cdot n^i" /> ステップで打ち切るものとする。<InlineMath math="B" /> は、段階 <InlineMath math="i" /> で、長さが <InlineMath math="n_i" /> の語を、<InlineMath math="B" /> に含めるかどうかを決める。</p>
                <p className="mt-2">段階 <InlineMath math="i" /> では、<InlineMath math="n_i" /> を、これまでの段階で決めたどの語の長さよりも、また、これまでの段階の機械が質問できる語の長さの上限（<InlineMath math="j \cdot n_j^j" />）よりも大きく、かつ <InlineMath math="2^{n_i} > i \cdot n_i^i" /> となるようにとる。これまでの段階で決めた部分を <InlineMath math="B_{i-1}" /> とし、決めていない語は <InlineMath math="B" /> に含めないと扱う。<InlineMath math="M_i" /> を、オラクル <InlineMath math="B_{i-1}" /> で、入力 <InlineMath math="1^{n_i}" /> に対して実行し、質問された語を記録する。</p>
                <p>・<InlineMath math="M_i" /> が受理したら、長さ <InlineMath math="n_i" /> の語を、<InlineMath math="B" /> に 1 つも入れない。</p>
                <p>・<InlineMath math="M_i" /> が拒否したら、質問されなかった長さ <InlineMath math="n_i" /> の語を 1 つ選んで、<InlineMath math="B" /> に入れる。質問の個数は <InlineMath math="i \cdot n_i^i < 2^{n_i}" /> 以下なので、このような語は存在する。</p>
                <p className="mt-2">どちらの場合も、<InlineMath math="B" /> の最終的な内容は、<InlineMath math="M_i" /> の実行中に質問された語について、<InlineMath math="B_{i-1}" /> の想定と同じである。長さが <InlineMath math="n_i" /> 未満の語は、前の段階で決まっている。長さが <InlineMath math="n_i" /> の語は、受理の場合は 1 つも入れず、拒否の場合は、質問されなかった語だけを入れた。長さが <InlineMath math="n_i" /> を超える語は、質問の長さの上限 <InlineMath math="i \cdot n_i^i" /> より後の段階 <InlineMath math="n_{i+1} > i \cdot n_i^i" /> 以降でしか入れない。したがって、<InlineMath math="M_i^B(1^{n_i})" /> は、<InlineMath math="M_i^{B_{i-1}}(1^{n_i})" /> と同じ答えを出す。</p>
                <p className="mt-2">受理の場合、長さ <InlineMath math="n_i" /> の語は <InlineMath math="B" /> にないので <InlineMath math="1^{n_i} \notin U_B" /> だが、<InlineMath math="M_i^B" /> は <InlineMath math="1^{n_i}" /> を受理する。拒否の場合、長さ <InlineMath math="n_i" /> の語が <InlineMath math="B" /> にあるので <InlineMath math="1^{n_i} \in U_B" /> だが、<InlineMath math="M_i^B" /> は拒否する。どちらも、<InlineMath math="M_i^B" /> は <InlineMath math="U_B" /> を正しく判定していない。</p>
                <p className="mt-2">多項式時間のオラクル機械は、どれも、ある <InlineMath math="M_i" /> の（<InlineMath math="i" /> を十分大きくとった）打ち切り版と、同じ言語を判定する。どの <InlineMath math="M_i" /> も <InlineMath math="U_B" /> を判定しないので、<InlineMath math="U_B \notin P^B" /> である。Definition 4.3-2 により <InlineMath math="U_B \in \mathrm{NP}^B" /> なので、<InlineMath math="P^B \ne \mathrm{NP}^B" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、P と NP の問題に、どんな証明が使えないかを教えてくれます。</p>

            <ContentBox type="remark" title="相対化する証明の限界と、非相対化の技法">
                <p>ある証明が、<b>相対化する</b>とは、その証明の議論が、機械にオラクルを与えても、そのまま成り立つことをいいます。階層定理（§4.1）や、サヴィッチの定理（§3.2）などの、機械の模倣と対角化だけに頼る証明は、相対化します。Theorem 4.3-1 から、<InlineMath math="P = \mathrm{NP}" /> を示す相対化する証明も、<InlineMath math="P \ne \mathrm{NP}" /> を示す相対化する証明も、存在しないことが分かります。もし存在すれば、どちらかのオラクルで、結論が成り立たなくなるからです。</p>
                <p className="mt-2">相対化しない技法も、いくつか知られています。第 5 章の、回路の下界に使う、確率や多項式の議論や、第 6 章の、IP = PSPACE の証明に使う算術化は、オラクルを与えると成り立たなくなる、相対化しない手法です。ただし、P と NP の問題に対しては、これらの手法にも別の障壁があります。ラズボロフとルディッチの「自然な証明」や、アーロンソンとウィグダーソンの「代数化」は、そうした障壁を、定式化したものです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、NP を、量化子の交代で、一段ずつ拡張した多項式階層を調べます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>オラクル機械は、1 ステップでオラクル <InlineMath math="A" /> に質問できる機械で、<InlineMath math="P^A" />、<InlineMath math="\mathrm{NP}^A" /> を定める（Definition 4.3-1）。<InlineMath math="A = \mathrm{TQBF}" /> のとき、<InlineMath math="P^A = \mathrm{NP}^A = \mathrm{PSPACE}" /> である（Proposition 4.3-1）。</li>
                    <li>オラクル <InlineMath math="B" /> に長さ <InlineMath math="n" /> の語があるかどうかの言語 <InlineMath math="U_B" /> は、つねに <InlineMath math="\mathrm{NP}^B" /> に属し、<InlineMath math="B" /> を対角化で作れば <InlineMath math="P^B" /> に属さない（Definition 4.3-2）。</li>
                    <li>ベイカー＝ギル＝ソロヴェイの定理：<InlineMath math="P^A = \mathrm{NP}^A" /> となる <InlineMath math="A" /> と、<InlineMath math="P^B \ne \mathrm{NP}^B" /> となる <InlineMath math="B" /> が存在する。したがって、相対化する証明では、P と NP の問題は解けない（Theorem 4.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
