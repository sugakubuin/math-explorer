import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function TuringMachines() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有限オートマトンは、入力を左から右へ 1 回読むだけで、記憶は状態だけでした。プッシュダウンオートマトンは、スタックという記憶を得ましたが、一番上しか見られません。さらに強力な機械として、チューリング機械を導入します。これは、無限に長いテープの上を、ヘッドが左右に自由に動いて、読んだ記号を書き換えられる機械で、現実の計算機が行える計算を、すべて表せると考えられています。</p>

            <p className="leading-relaxed">この節では、チューリング機械を定義し、受理する言語（帰納的可算言語）と、必ず停止して答える機械で判定できる言語（帰納的言語）を区別します。両者の関係を、補集合を使って特徴づけます。続いて、テープが複数ある機械と、非決定性の機械を定義し、どちらも、1 本のテープをもつ決定性の機械で模倣できること、すなわち、能力は変わらないことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チューリング機械</h2>

            <p className="leading-relaxed">テープは、左端があり、右へ無限に延びているとします。入力の語は左端に書かれていて、その右は空白記号で埋まっています。機械は、有限個の状態をもち、各ステップで、ヘッドの下の記号と状態から、次の状態、書き込む記号、ヘッドを動かす向きを決めます。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (チューリング機械)">
                <p><b>チューリング機械（Turing machine, TM）</b>とは、8 つ組 <InlineMath math="M = (Q, \Sigma, \Gamma, \delta, q_0, q_{\mathrm{acc}}, q_{\mathrm{rej}}, \sqcup)" /> のことである。ここで <InlineMath math="Q" /> は状態の有限集合、<InlineMath math="\Sigma" /> は入力アルファベット、<InlineMath math="\Gamma \supseteq \Sigma \cup \{\sqcup\}" /> はテープ記号の有限集合、<InlineMath math="\sqcup \in \Gamma \setminus \Sigma" /> は<b>空白記号（blank）</b>、<InlineMath math="q_0" /> は初期状態、<InlineMath math="q_{\mathrm{acc}}, q_{\mathrm{rej}} \in Q" /> は互いに異なる<b>受理状態</b>と<b>拒否状態</b>であり、遷移関数は</p>
                <BlockMath math="\delta : (Q \setminus \{q_{\mathrm{acc}}, q_{\mathrm{rej}}\}) \times \Gamma \to Q \times \Gamma \times \{L, R\}" />
                <p>である。<b>コンフィギュレーション（configuration）</b>を、<InlineMath math="u\,q\,v" />（<InlineMath math="u, v \in \Gamma^*" />、<InlineMath math="q \in Q" />）と書く。これは、テープの内容が <InlineMath math="uv" />（その右は空白）で、ヘッドが <InlineMath math="v" /> の最初の記号の上にあり、状態が <InlineMath math="q" /> であることを表す。<InlineMath math="\delta(q, c) = (p, d, R)" /> のとき、<InlineMath math="u\,q\,cv \vdash ud\,p\,v" /> と動き、<InlineMath math="\delta(q, c) = (p, d, L)" /> のとき、<InlineMath math="ua\,q\,cv \vdash u\,p\,adv" /> と動く（ヘッドが左端にあるときは、左へ動けず、その場にとどまる）。入力 <InlineMath math="w" /> に対する初期のコンフィギュレーションは <InlineMath math="q_0 w" /> であり、<InlineMath math="q_{\mathrm{acc}}" /> を含むコンフィギュレーションに到達すれば受理して停止し、<InlineMath math="q_{\mathrm{rej}}" /> に到達すれば拒否して停止する。<InlineMath math="M" /> が受理する語の全体を <InlineMath math="L(M)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (0^n 1^n を受理するチューリング機械)">
                <p><InlineMath math="\Sigma = \{0, 1\}" />、<InlineMath math="\Gamma = \{0, 1, X, Y, \sqcup\}" /> とする。左端の 0 に <InlineMath math="X" /> を、それに対応する 1 に <InlineMath math="Y" /> を書いて印をつける作業をくり返す機械である。遷移は次のとおりで、書いていない組合せは、拒否状態へ移る。</p>
                <BlockMath math="\begin{aligned} &\delta(q_0, 0) = (q_1, X, R), \quad \delta(q_0, Y) = (q_3, Y, R), \\ &\delta(q_0, \sqcup) = (q_{\mathrm{acc}}, \sqcup, R), \\ &\delta(q_1, 0) = (q_1, 0, R), \quad \delta(q_1, Y) = (q_1, Y, R), \\ &\delta(q_1, 1) = (q_2, Y, L), \\ &\delta(q_2, 0) = (q_2, 0, L), \quad \delta(q_2, Y) = (q_2, Y, L), \\ &\delta(q_2, X) = (q_0, X, R), \\ &\delta(q_3, Y) = (q_3, Y, R), \quad \delta(q_3, \sqcup) = (q_{\mathrm{acc}}, \sqcup, R) \end{aligned}" />
                <p className="mt-2">語 <InlineMath math="0011" /> では、コンフィギュレーションは次のように移り、受理される。</p>
                <BlockMath math="\begin{aligned} q_0\,0011 &\vdash X\,q_1\,011 \vdash X0\,q_1\,11 \vdash X\,q_2\,0Y1 \\ &\vdash q_2\,X0Y1 \vdash X\,q_0\,0Y1 \vdash XX\,q_1\,Y1 \\ &\vdash XXY\,q_1\,1 \vdash XX\,q_2\,YY \vdash X\,q_2\,XYY \\ &\vdash XX\,q_0\,YY \vdash XXY\,q_3\,Y \vdash XXYY\,q_3\,\sqcup \\ &\vdash XXYY\sqcup\,q_{\mathrm{acc}} \end{aligned}" />
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>Example 4.1-1 の機械が、<InlineMath math="0011" /> を読む途中の様子（2 回目の対応づけが終わった直後）。テープは右へ無限に延び、ヘッドが 1 か所を指し、有限個の状態が内部にある。</>}>
                <Fig4_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">帰納的可算言語と帰納的言語</h2>

            <p className="leading-relaxed">チューリング機械には、有限オートマトンにはなかった、新しい可能性があります。それは、永久に動き続けて、停止しないことです。受理も拒否もしないので、「機械が受理する」ことと、「機械が答えを出す」ことは、別の概念になります。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (帰納的可算言語と帰納的言語)">
                <p>言語 <InlineMath math="L" /> が、ある TM <InlineMath math="M" /> により <InlineMath math="L = L(M)" /> と表されるとき、<InlineMath math="L" /> を<b>帰納的可算言語（recursively enumerable language, RE）</b>、または<b>認識可能（Turing-recognizable）</b>であるという。TM が、どの入力でも、有限ステップで受理か拒否により停止するとき、<b>決定機械（decider）</b>という。決定機械 <InlineMath math="M" /> により <InlineMath math="L = L(M)" /> と表される言語 <InlineMath math="L" /> を、<b>帰納的言語（recursive language）</b>、または<b>決定可能（decidable）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (決定可能な言語)">
                <p>Example 4.1-1 の機械は、各回の作業で 0 と 1 を 1 つずつ <InlineMath math="X, Y" /> に変えるので、有限回で停止する。そのため、決定機械であり、<InlineMath math="\{0^n1^n\}" /> は決定可能である。</p>
                <p className="mt-2">一般に、正規言語はすべて決定可能である。DFA の状態を、TM の状態として持ち、ヘッドを右へ動かしながら入力を読み、空白記号に着いたら、DFA の状態が受理状態かどうかで、受理か拒否をすればよい。文脈自由言語も決定可能であることは、§4.2 の議論と第 5 章の CYK 法から従う。</p>
            </ContentBox>

            <p className="leading-relaxed">決定可能性と認識可能性の関係は、補集合の認識可能性で、完全に特徴づけられます。直観的には、「言語に属する語」と「属さない語」の両方を、いつかは見つけてくれる機械が 2 台あれば、並行して動かすことで、必ず答えが出るのです。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (決定可能性と補集合)">
                <p>言語 <InlineMath math="L \subseteq \Sigma^*" /> が決定可能であることと、<InlineMath math="L" /> とその補集合 <InlineMath math="\overline{L}" /> がともに認識可能であることは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(⇒) <InlineMath math="M" /> を <InlineMath math="L" /> の決定機械とする。<InlineMath math="L \subseteq L(M)" /> なので、<InlineMath math="L" /> は認識可能である。<InlineMath math="M" /> の受理状態と拒否状態を入れかえた機械は、決定機械で、<InlineMath math="\overline{L}" /> を受理するので、<InlineMath math="\overline{L}" /> も認識可能である。</p>
                <p className="mt-2">(⇐) <InlineMath math="M_1" /> が <InlineMath math="L" /> を、<InlineMath math="M_2" /> が <InlineMath math="\overline{L}" /> を受理するとする。入力 <InlineMath math="w" /> に対し、<InlineMath math="M_1" /> と <InlineMath math="M_2" /> を、1 ステップずつ交互に動かす 2 テープの機械 <InlineMath math="M" /> を作る（Theorem 4.1-2 により、1 テープの機械で実現できる）。<InlineMath math="w \in L" /> または <InlineMath math="w \in \overline{L}" /> のどちらか一方が成り立ち、成り立つ側の機械は、有限ステップで受理する。<InlineMath math="M_1" /> が受理したら <InlineMath math="M" /> も受理し、<InlineMath math="M_2" /> が受理したら <InlineMath math="M" /> は拒否する。どの入力でも停止するので、<InlineMath math="M" /> は決定機械で、<InlineMath math="L(M) = L" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補集合の機械を、具体的な機械で確かめます。</p>

            <ContentBox type="example" title="Example 4.1-3 (補集合の機械)">
                <p>Example 4.1-1 の機械 <InlineMath math="M" /> の受理状態と拒否状態を入れかえた <InlineMath math="M^c" /> は、<InlineMath math="\overline{\{0^n1^n\}}" /> を受理する。たとえば語 <InlineMath math="001" /> では、<InlineMath math="q_0\,001 \vdash X\,q_1\,01 \vdash X0\,q_1\,1 \vdash X\,q_2\,0Y \vdash q_2\,X0Y \vdash X\,q_0\,0Y \vdash XX\,q_1\,Y \vdash XXY\,q_1\,\sqcup" /> と進み、<InlineMath math="\delta(q_1, \sqcup)" /> が未定義で、<InlineMath math="M" /> は拒否する。したがって <InlineMath math="M^c" /> は <InlineMath math="001" /> を受理する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テープの数と非決定性</h2>

            <p className="leading-relaxed">機械の定義を、より便利な形に拡張します。テープを複数にする、あるいは非決定性を許すと、プログラムを書くのは楽になりますが、受理できる言語の族は変わりません。</p>

            <ContentBox type="definition" title="Definition 4.1-3 (多テープ機械と非決定性機械)">
                <p><b><InlineMath math="k" /> テープチューリング機械</b>は、テープとヘッドを <InlineMath math="k" /> 組もち、遷移関数が</p>
                <BlockMath math="\delta : (Q \setminus \{q_{\mathrm{acc}}, q_{\mathrm{rej}}\}) \times \Gamma^k \to Q \times \Gamma^k \times \{L, R, S\}^k" />
                <p>であるものをいう。入力は第 1 テープに置かれ、<InlineMath math="S" /> はヘッドを動かさないことを表す。<b>非決定性チューリング機械（nondeterministic TM, NTM）</b>は、遷移関数が <InlineMath math="\delta : (Q \setminus \{q_{\mathrm{acc}}, q_{\mathrm{rej}}\}) \times \Gamma \to \mathcal{P}(Q \times \Gamma \times \{L, R\})" /> であるものをいう。NTM は、ある選び方の列で <InlineMath math="q_{\mathrm{acc}}" /> に着くとき、語を受理する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-4 (2 テープによる 0^n 1^n)">
                <p>2 テープ機械で <InlineMath math="\{0^n1^n\}" /> を受理する方法を示す。まず、第 1 テープの 0 を読むたびに、第 2 テープに 0 を 1 つ写して、両方のヘッドを右に進める。第 1 テープで 1 に着いたら、第 2 テープのヘッドを 1 つ戻して、最後の 0 の上に置く。以後、第 1 テープの 1 を 1 つ読むたびに、第 2 テープの 0 を 1 つ読んで、第 2 テープのヘッドを左へ戻す。第 1 テープの 1 を読み終えて空白に着いたとき、ちょうど第 2 テープの 0 も、左端の 0 まで使い切っていれば受理し、余りや不足があれば拒否する。</p>
                <p className="mt-2">この機械は、語の長さを <InlineMath math="N" /> とすると、約 <InlineMath math="2N" /> ステップで停止する。1 テープの Example 4.1-1 の機械が、<InlineMath math="N" /> の 2 乗に比例するステップ数を要したのと、対照的である。ただし、受理する言語は、同じである。</p>
            </ContentBox>

            <p className="leading-relaxed">1 本のテープは、複数のテープを「並べて」書くことで、複数のテープの代わりになります。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (多テープ機械の模倣)">
                <p><InlineMath math="k" /> テープチューリング機械 <InlineMath math="M" /> に対し、<InlineMath math="L(S) = L(M)" /> となる（1 テープの）チューリング機械 <InlineMath math="S" /> が存在する。さらに、<InlineMath math="M" /> が決定機械ならば、<InlineMath math="S" /> も決定機械にできる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> は、<InlineMath math="M" /> の <InlineMath math="k" /> 本のテープの内容を、区切り記号 <InlineMath math="\#" /> でつないで、1 本のテープに書く。<InlineMath math="M" /> の各ヘッドの位置は、そのテープ記号に印（上付きの点）をつけた記号で表す。<InlineMath math="S" /> は、まず入力 <InlineMath math="w" /> を、第 1 テープの部分に整えて、残りの <InlineMath math="k - 1" /> 本分を空白にする。</p>
                <p className="mt-2"><InlineMath math="M" /> の 1 ステップを模倣するには、<InlineMath math="S" /> が、テープ全体を左から右へ走査して、印のついた <InlineMath math="k" /> 個の記号を集め（状態に有限個の情報を記憶できる）、<InlineMath math="M" /> の遷移 <InlineMath math="\delta" /> を引く。次に、もう一度走査して、各印の位置の記号を書き換え、印を、指定された向きに 1 つ動かす。ヘッドが、あるテープの書かれた範囲の右端を超えるときは、その右側の内容を 1 つずつ右へずらして、空白の場所を作る。以上の模倣は、有限個の状態と、有限回の走査で実現でき、<InlineMath math="M" /> が受理（拒否）するとき、そのときに限り、<InlineMath math="S" /> も受理（拒否）する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">非決定性の機械は、枝分かれする計算の木をたどります。決定性の機械で模倣するには、この木を、浅いほうから順に調べればよいのです。深いところを先に調べると、止まらない枝に入り込んで、浅い所にある受理の枝を見落とすおそれがあるからです。</p>

            <ContentBox type="theorem" title="Theorem 4.1-3 (非決定性機械の模倣)">
                <p>非決定性チューリング機械 <InlineMath math="N" /> に対し、<InlineMath math="L(M) = L(N)" /> となる決定性チューリング機械 <InlineMath math="M" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N" /> の各コンフィギュレーションからの選択肢の最大数を <InlineMath math="b" /> とする。<InlineMath math="N" /> の計算の木の各頂点に、根からの選択肢の番号の列（<InlineMath math="\{1, \ldots, b\}" /> 上の語）で、アドレスを付ける。3 テープの決定性機械 <InlineMath math="M" /> を、次のように作る。第 1 テープは入力を保存し、第 2 テープは <InlineMath math="N" /> の動作の模倣に使い、第 3 テープにはアドレスを書く。</p>
                <p className="mt-2"><InlineMath math="M" /> は、アドレスを、長さの小さい順に、同じ長さでは辞書式順序で、第 3 テープに順に生成する。各アドレスについて、第 1 テープの入力を第 2 テープに写し、そのアドレスの選択肢に従って、<InlineMath math="N" /> を模倣する。その過程で <InlineMath math="N" /> が受理状態に着いたら、<InlineMath math="M" /> は受理する。アドレスが不適切（選択肢がない）か、模倣が拒否状態に着いたときは、次のアドレスへ進む。</p>
                <p className="mt-2"><InlineMath math="N" /> が <InlineMath math="w" /> を受理するなら、受理に至る有限の長さのアドレスがあり、<InlineMath math="M" /> は、それより短い有限個のアドレスを調べたあとで、そのアドレスに着くので、受理する。<InlineMath math="N" /> が <InlineMath math="w" /> を受理しないなら、どのアドレスでも受理状態に着かないので、<InlineMath math="M" /> は受理しない。よって <InlineMath math="L(M) = L(N)" /> であり、Theorem 4.1-2 により、1 テープの機械にもできる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">機械の定義の選び方について、補足します。</p>

            <ContentBox type="remark" title="チューリング機械の頑健性">
                <p>テープの数を増やしても、非決定性を許しても、あるいは両側に無限なテープにしても、受理できる言語の族は変わりません。これは、チューリング機械の定義が、偶然の選択ではなく、「計算できること」という概念の、安定した表現であることを示唆します。「計算できることは、チューリング機械で計算できることである」という考えを、チャーチ・チューリングの提唱といいます。これは数学的な定理ではなく、「計算」という直観的な概念と、数学的な定義を結びつける主張で、証明できるものではありません。ただし、これまで提案された、あらゆる計算モデルが、チューリング機械と同等であることが示されています。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、テープの使える領域を、入力の長さに制限した機械（線形拘束オートマトン）と、それに対応する文法の階層を調べます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>チューリング機械は、無限のテープ上でヘッドを動かして記号を読み書きする機械である。受理する言語を帰納的可算言語、どの入力でも停止する機械で受理できる言語を帰納的言語（決定可能）という。</li>
                    <li>言語が決定可能であることは、その言語と補集合がともに認識可能であることと同値である（Theorem 4.1-1）。</li>
                    <li>多テープ機械と非決定性機械は、1 テープの決定性機械で模倣できる（Theorem 4.1-2、Theorem 4.1-3）。受理できる言語の族は変わらない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
