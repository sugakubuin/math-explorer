import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function ContextSensitiveLanguagesAndLBA() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§3.4 で見たように、文脈自由文法では、<InlineMath math="\{a^nb^nc^n\}" /> のように、3 つの数を同時に合わせる言語を生成できません。この言語を扱うには、規則の左辺に、非終端記号だけでなく、その周りの文脈を含められるように、文法を拡張する必要があります。そのとき、規則が語を短くしないという制限を付けると、生成できる言語の族が、きれいな機械の模型で特徴づけられます。それが、テープの使える範囲を入力の長さに制限した、線形拘束オートマトンです。</p>

            <p className="leading-relaxed">この節では、語を縮めない規則からなる文法と、それが生成する文脈依存言語を定義し、<InlineMath math="\{a^nb^nc^n\}" /> を例に、生成される言語を厳密に調べます。続いて、線形拘束オートマトンを定義し、文脈依存言語がちょうどこの機械で受理される言語であることを、両方向の構成で示します。最後に、文脈依存言語が決定可能であることを、証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">文脈依存文法</h2>

            <ContentBox type="definition" title="Definition 4.2-1 (文脈依存文法と文脈依存言語)">
                <p><b>文脈依存文法（context-sensitive grammar, CSG）</b>とは、<InlineMath math="G = (V, \Sigma, P, S)" /> のうち、すべての規則が <InlineMath math="\alpha \to \beta" />（<InlineMath math="\alpha, \beta \in (V \cup \Sigma)^*" />、<InlineMath math="\alpha" /> は非終端記号を 1 つ以上含む）の形で、次をみたすものをいう。</p>
                <BlockMath math="|\alpha| \le |\beta|" />
                <p>この制限を<b>非収縮性（non-contracting）</b>という。ただし、<InlineMath math="S \to \varepsilon" /> は、<InlineMath math="S" /> がどの右辺にも現れないときに限って許される。CSG で生成できる言語を、<b>文脈依存言語（context-sensitive language, CSL）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (a^n b^n c^n を生成する文法)">
                <p>非終端記号を <InlineMath math="S, B, C" /> とし、規則を次のとおりとする。</p>
                <BlockMath math="\begin{aligned} &S \to aSBC \mid aBC, \qquad CB \to BC, \\ &aB \to ab, \quad bB \to bb, \\ &bC \to bc, \quad cC \to cc \end{aligned}" />
                <p className="mt-2">どの規則でも左辺の長さは、右辺の長さ以下である。語 <InlineMath math="aabbcc" /> は、次のように導出される。</p>
                <BlockMath math="\begin{aligned} S &\Rightarrow aSBC \Rightarrow aaBCBC \Rightarrow aaBBCC \\ &\Rightarrow aabBCC \Rightarrow aabbCC \Rightarrow aabbcC \\ &\Rightarrow aabbcc \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">例の文法が、<InlineMath math="\{a^nb^nc^n \mid n \ge 1\}" /> を過不足なく生成することを証明します。導出の途中の形に、どんな制約があるかを調べるのが、要点です。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (Example 4.2-1 の文法の正しさ)">
                <p>Example 4.2-1 の文法 <InlineMath math="G" /> について、次が成り立つ。</p>
                <BlockMath math="L(G) = \{a^nb^nc^n \mid n \ge 1\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\supseteq" />) <InlineMath math="n \ge 1" /> とする。<InlineMath math="S \to aSBC" /> を <InlineMath math="n - 1" /> 回、続けて <InlineMath math="S \to aBC" /> を 1 回使うと、<InlineMath math="S \Rightarrow^* a^n(BC)^n" /> を得る。規則 <InlineMath math="CB \to BC" /> を何回か使って、すべての <InlineMath math="B" /> を左へ寄せると、<InlineMath math="a^nB^nC^n" /> になる。次に <InlineMath math="aB \to ab" /> と <InlineMath math="bB \to bb" /> を左から順に使うと <InlineMath math="a^nb^nC^n" /> になり、<InlineMath math="bC \to bc" /> と <InlineMath math="cC \to cc" /> を左から順に使うと <InlineMath math="a^nb^nc^n" /> になる。</p>
                <p className="mt-2">(<InlineMath math="\subseteq" />) <InlineMath math="w \in L(G)" /> とし、導出の途中の形を調べる。(i) すべての規則は、<InlineMath math="a" /> の個数の増加を、<InlineMath math="S" /> の規則でのみ起こし、そのとき <InlineMath math="B" /> と <InlineMath math="C" /> も 1 つずつ増やす。<InlineMath math="aB \to ab" /> と <InlineMath math="bB \to bb" /> は <InlineMath math="B" /> を <InlineMath math="b" /> に、<InlineMath math="bC \to bc" /> と <InlineMath math="cC \to cc" /> は <InlineMath math="C" /> を <InlineMath math="c" /> に換えるだけで、<InlineMath math="CB \to BC" /> は文字の個数を変えない。したがって、どの途中の形でも、<InlineMath math="a" /> の個数 = <InlineMath math="B" /> と <InlineMath math="b" /> の個数の和 = <InlineMath math="C" /> と <InlineMath math="c" /> の個数の和が成り立つ。<InlineMath math="w" /> には <InlineMath math="B, C" /> がないので、<InlineMath math="w" /> の <InlineMath math="a, b, c" /> の個数は等しく、それを <InlineMath math="n \ge 1" /> とおく。</p>
                <p className="mt-2">(ii) 文字 <InlineMath math="a" /> は、<InlineMath math="S" /> の規則でだけ、形の左端に生じるので、<InlineMath math="w" /> の最初の <InlineMath math="n" /> 文字は <InlineMath math="a" /> である。(iii) 文字 <InlineMath math="b" /> が生じるのは、左隣が <InlineMath math="a" /> か <InlineMath math="b" /> のときだけなので、帰納的に、<InlineMath math="b" /> はすべて、<InlineMath math="a" /> の連なりの直後に、連続して並ぶ。(iv) 文字 <InlineMath math="c" /> が生じるのは、左隣が <InlineMath math="b" /> か <InlineMath math="c" /> のときだけなので、<InlineMath math="c" /> はすべて、<InlineMath math="b" /> の連なりの直後に、連続して並ぶ。(v) <InlineMath math="c" /> が一度できると、その右に <InlineMath math="B" /> があるとき、その <InlineMath math="B" /> は <InlineMath math="b" /> に変わる（左隣が <InlineMath math="c" /> なので不可能）ことも、左へ動く（<InlineMath math="cB" /> を書き換える規則がない）こともできず、語に至れない。したがって <InlineMath math="w = a^nb^nc^n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形拘束オートマトン</h2>

            <p className="leading-relaxed">チューリング機械のテープは、無限に使えます。これを、入力が書かれた範囲に限ると、機械の記憶の量は、入力の長さに比例することになります。文脈依存文法の「語を縮めない」という制限に、ちょうど対応します。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (線形拘束オートマトン)">
                <p><b>線形拘束オートマトン（linear bounded automaton, LBA）</b>とは、非決定性チューリング機械であって、入力 <InlineMath math="w" /> の両端に、書き換えられない端記号 <InlineMath math="\vartriangleleft, \vartriangleright" /> を置いた <InlineMath math="\vartriangleleft w \vartriangleright" /> を初期のテープとし、ヘッドが、2 つの端記号の間（端記号の上を含む）から出ないものをいう。LBA が受理する語の全体を <InlineMath math="L(M)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (a^n b^n c^n を受理する LBA)">
                <p><InlineMath math="\{a^nb^nc^n \mid n \ge 1\}" /> は、Example 4.1-1 と同じ要領で、LBA で受理できる。ヘッドを左端へ戻し、左端から右へ進んで、最初の印のない <InlineMath math="a" /> に印をつけ、さらに右へ進んで、最初の印のない <InlineMath math="b" /> に、続いて、最初の印のない <InlineMath math="c" /> に印をつける。これをくり返し、ある回で、印のない <InlineMath math="a, b, c" /> の個数が同時に 0 になれば受理し、そうでなければ拒否する。使うのは入力の範囲のセルだけで、新しい記号を書き込むことはあっても、テープを延ばさない。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>LBA のテープ。入力 <InlineMath math="abc" /> の両端に端記号があり、ヘッドはその間でしか動かない。Example 4.2-2 では、読み終えた文字に印をつけていく。</>}>
                <Fig4_2_1 />
            </Figure>

            <p className="leading-relaxed">文脈依存文法と LBA は、受理する言語の族が一致します。2 つの方向の変換を、順に示します。まず、文法から機械を作ります。機械は、入力の語から、導出を逆にたどって、開始記号に戻れるかを調べます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (文脈依存言語は LBA で受理できる)">
                <p>文脈依存文法 <InlineMath math="G" /> に対し、<InlineMath math="L(M) = L(G)" /> となる LBA <InlineMath math="M" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>非収縮性により、<InlineMath math="S \Rightarrow^* w" /> の導出に現れるすべての形の長さは、<InlineMath math="|w|" /> 以下である。これを使い、導出を、<InlineMath math="w" /> から逆向きにたどる LBA <InlineMath math="M" /> を作る。<InlineMath math="M" /> は、テープに、現在の形を書いておく（初めは <InlineMath math="w" />）。非決定的に、規則 <InlineMath math="\alpha \to \beta" /> と、現在の形に <InlineMath math="\beta" /> が現れる位置を選び、その <InlineMath math="\beta" /> を <InlineMath math="\alpha" /> に書き換える。<InlineMath math="|\alpha| \le |\beta|" /> なので、形は長くならず、余った分は、空白に相当する詰め物の記号で埋める（左へ詰めて、テープの範囲内に収める）。現在の形がちょうど <InlineMath math="S" /> になったら受理する。</p>
                <p className="mt-2"><InlineMath math="w \in L(G)" /> なら、導出を逆にたどる選択があり、<InlineMath math="M" /> は受理する。逆に、<InlineMath math="M" /> が受理するなら、逆向きの書き換えの列は、<InlineMath math="S" /> から <InlineMath math="w" /> への導出になる。したがって <InlineMath math="L(M) = L(G)" /> である。空語は、<InlineMath math="S \to \varepsilon" /> の有無に応じて、別に扱う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆に、LBA から文法を作ります。LBA の動作を、文法の書き換えとして再現するため、各セルに、「元の入力の文字」と「現在のテープの内容（と状態）」の組を持たせた記号を使います。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (LBA で受理できる言語は文脈依存である)">
                <p>LBA <InlineMath math="M" /> に対し、<InlineMath math="L(G) = L(M) \setminus \{\varepsilon\}" /> となる文脈依存文法 <InlineMath math="G" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>これは、証明の概略である。<InlineMath math="M" /> のテープ記号を <InlineMath math="\Gamma" />、状態の集合を <InlineMath math="Q" /> とする。<InlineMath math="G" /> の非終端記号として、<InlineMath math="[a, X]" />（<InlineMath math="a \in \Sigma" />、<InlineMath math="X \in \Gamma" />）と、ヘッドの位置を表す <InlineMath math="[a, qX]" />（<InlineMath math="q \in Q" />）などを用意する。第 1 成分は、元の入力の文字、第 2 成分は、現在のテープの内容と状態である。規則は 3 種類である。</p>
                <p className="mt-2">(1) 生成：<InlineMath math="S \to A_1" />、<InlineMath math="A_1 \to [a, q_0a]A_2 \mid [a, q_0a]" /> など。入力の各文字 <InlineMath math="a" /> に対し、<InlineMath math="[a, a]" /> を並べて、最初のセルにだけ初期状態を付けた列を作る。語の長さは、ここでだけ増える。</p>
                <p className="mt-2">(2) 模倣：<InlineMath math="M" /> の遷移ごとに、隣り合う 2 つのセル（または 1 つのセル）の第 2 成分を書き換える規則を作る。たとえば、<InlineMath math="(p, Y, R) \in \delta(q, X)" /> には、<InlineMath math="[a, qX][b, Z] \to [a, Y][b, pZ]" /> を対応させる。これらの規則は、長さを変えない。</p>
                <p className="mt-2">(3) 回収：セルの第 2 成分に受理状態が現れたら、そのセルを第 1 成分（終端記号）に変え、その波及で、他のすべてのセルも第 1 成分に変える。</p>
                <p className="mt-2">規則 (1) は、入力 <InlineMath math="w" /> を第 1 成分に保存し、(2) は <InlineMath math="M" /> の計算を再現し、(3) は、受理する計算が見つかったときだけ、保存した語 <InlineMath math="w" /> を取り出す。したがって <InlineMath math="G" /> は、<InlineMath math="M" /> が受理する語を、過不足なく生成する。どの規則も左辺は右辺より長くならないので、<InlineMath math="G" /> は文脈依存文法である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">文脈依存言語の決定可能性</h2>

            <p className="leading-relaxed">非収縮性は、「語が与えられたとき、その導出に現れる形の長さが、語の長さ以下に限られる」という強い制約です。これが、文脈依存言語の所属問題を、決定可能にします。</p>

            <ContentBox type="theorem" title="Theorem 4.2-3 (文脈依存言語は決定可能)">
                <p>文脈依存文法 <InlineMath math="G" /> と語 <InlineMath math="w" /> に対し、<InlineMath math="w \in L(G)" /> かどうかを判定するアルゴリズムが存在する。したがって、文脈依存言語は決定可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = |w|" /> とする。<InlineMath math="n = 0" /> のときは、規則 <InlineMath math="S \to \varepsilon" /> の有無を見ればよい。<InlineMath math="n \ge 1" /> とし、長さが <InlineMath math="n" /> 以下の形の全体を <InlineMath math="T_n" /> とする。<InlineMath math="T_n" /> は有限集合で、元の個数は <InlineMath math="\displaystyle \sum_{k=0}^{n}|V \cup \Sigma|^k" /> 以下である。<InlineMath math="W_0 = \{S\}" /> とし、<InlineMath math="W_{i+1}" /> を、<InlineMath math="W_i" /> と、<InlineMath math="W_i" /> の元から 1 ステップで導出できる形のうち <InlineMath math="T_n" /> に属するもの全体の和集合とする。<InlineMath math="W_0 \subseteq W_1 \subseteq \cdots \subseteq T_n" /> なので、有限回で、<InlineMath math="W_{i+1} = W_i" /> になる。</p>
                <p className="mt-2">非収縮性により、<InlineMath math="S \Rightarrow^* w" /> の導出に現れる形の長さは、すべて <InlineMath math="n" /> 以下なので、<InlineMath math="w \in L(G)" /> は、<InlineMath math="w \in W_i" />（<InlineMath math="W_i" /> が止まったときの集合）と同値である。この集合は、有限回の計算で求まるので、判定のアルゴリズムが得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この判定のアルゴリズムを、Example 4.2-1 の文法で実行します。</p>

            <ContentBox type="example" title="Example 4.2-3 (Example 4.2-1 の文法での所属判定)">
                <p>語 <InlineMath math="abc" />（<InlineMath math="n = 3" />）を判定する。<InlineMath math="W_0 = \{S\}" /> で、<InlineMath math="S" /> から 1 ステップで得られる形のうち、長さ 3 以下のものは <InlineMath math="aBC" /> だけ（<InlineMath math="aSBC" /> は長さ 4）なので、<InlineMath math="W_1 = \{S, aBC\}" /> となる。以下、<InlineMath math="aBC \Rightarrow abC" /> で <InlineMath math="W_2 = \{S, aBC, abC\}" />、<InlineMath math="abC \Rightarrow abc" /> で <InlineMath math="W_3 = \{S, aBC, abC, abc\}" />、そして <InlineMath math="W_4 = W_3" /> となる。<InlineMath math="abc \in W_3" /> なので、<InlineMath math="abc \in L(G)" /> である。</p>
                <p className="mt-2">語 <InlineMath math="ab" />（<InlineMath math="n = 2" />）では、<InlineMath math="aBC" /> も長さ 3 で、どの形も <InlineMath math="T_2" /> に入らないので、<InlineMath math="W_1 = W_0 = \{S\}" /> で止まる。<InlineMath math="ab \notin W_0" /> なので、<InlineMath math="ab \notin L(G)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">文脈依存言語の位置づけについて、補足します。</p>

            <ContentBox type="remark" title="文脈依存言語の位置づけ">
                <p>Theorem 4.2-3 から、文脈依存言語は、決定可能な言語の族に含まれます。実際には、真に含まれることが、次の §4.3 の対角線論法で示されます。LBA についても、いくつか知られていることがあります。決定性 LBA と非決定性 LBA の受理する言語の族が一致するかどうかは、長い間、未解決の問題（LBA 問題）でした。一方、非決定性 LBA は、補集合でも閉じること（イマーマン・セーチェーニの定理）が、証明されています。どちらも、本書の範囲を超えるので、証明しません。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、文法の規則の形に応じた階層（チョムスキー階層）を整理し、チューリング機械で解けない問題があることを証明します。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>文脈依存文法は、語を縮めない規則からなる文法で、<InlineMath math="\{a^nb^nc^n\}" /> のような言語を生成できる（Proposition 4.2-1）。</li>
                    <li>文脈依存言語は、線形拘束オートマトンが受理する言語と一致する（Theorem 4.2-1、Theorem 4.2-2）。</li>
                    <li>導出に現れる形の長さが語の長さ以下に限られるので、文脈依存言語は決定可能である（Theorem 4.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
