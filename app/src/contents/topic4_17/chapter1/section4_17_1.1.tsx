import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4171 } from '../figures/Figures';

export default function MarkovPropertyAndMatrix() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">明日の天気は、今日の天気から大まかに予想できます。すごろくの次の位置は、今いるマスとさいころの目で決まります。このように、次の状態の確率が、過去の経路によらず現在の状態だけで決まる現象は数多くあります。これを数学の対象にしたものがマルコフ連鎖です。</p>

            <p className="leading-relaxed">独立な試行の列は扱いやすい対象ですが、現実の多くの現象には時間の前後のつながりがあります。マルコフ連鎖は、独立性を少しだけ緩めて、直前の状態への依存を許したものです。それでも、行列の計算を使って詳しく調べることができます。この節では定義を与え、そのような確率過程が本当に存在することまで確認します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルコフ連鎖の定義</h2>

            <p className="leading-relaxed">状態の集まりを <InlineMath math="S" /> と書きます。以下では <InlineMath math="S" /> は有限集合か可算無限集合とし、<b>状態空間</b>（state space）と呼びます。状態から状態への移りやすさは、行列で表します。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (遷移確率行列)">
                <p><InlineMath math="S" /> で添字づけられた非負の数の表 <InlineMath math="P = (p(x,y))_{x,y \in S}" /> が、すべての <InlineMath math="x \in S" /> で</p>
                <BlockMath math="\sum_{y \in S} p(x,y) = 1" />
                <p className="mt-2">を満たすとき、<InlineMath math="P" /> を<b>遷移確率行列</b>（せんいかくりつぎょうれつ、transition matrix）、または<b>確率行列</b>（stochastic matrix）という。<InlineMath math="p(x,y)" /> を <InlineMath math="x" /> から <InlineMath math="y" /> への<b>遷移確率</b>（transition probability）といい、<InlineMath math="p_{xy}" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (天気のモデル)">
                <p>状態を晴れ <InlineMath math="0" /> と雨 <InlineMath math="1" /> とする。晴れの翌日は確率 <InlineMath math="0.8" /> で晴れ、雨の翌日は確率 <InlineMath math="0.4" /> で晴れとすると</p>
                <BlockMath math="P = \begin{pmatrix} 0.8 & 0.2 \\ 0.4 & 0.6 \end{pmatrix}" />
                <p className="mt-2">となる。どちらの行の和も <InlineMath math="1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>天気のモデルの遷移図。矢印に添えた数が遷移確率である。</>}>
                <Fig4171 />
            </Figure>

            <p className="leading-relaxed">遷移確率行列は、図のような有向グラフで表すこともできます。頂点が状態、矢印が1回の移動です。次に、この表に従って動く確率変数の列を定義します。確率は <InlineMath math="\mathbb{P}" /> と書きます。確率論では <InlineMath math="P" /> と書くことが多いのですが、ここでは行列の <InlineMath math="P" /> と区別するためです。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (マルコフ連鎖)">
                <p><InlineMath math="S" /> に値をとる確率変数の列 <InlineMath math="(X_n)_{n \geq 0}" /> が、すべての <InlineMath math="n" /> と <InlineMath math="x_0, \ldots, x_n, y \in S" /> に対して、条件となる事象の確率が正であれば</p>
                <BlockMath math="\begin{aligned} &\mathbb{P}(X_{n+1} = y \mid X_0 = x_0, \ldots, X_n = x_n) \\ &\quad = p(x_n, y) \end{aligned}" />
                <p className="mt-2">を満たすとき、遷移確率行列 <InlineMath math="P" /> をもつ<b>マルコフ連鎖</b>（Markov chain）という。この性質を<b>マルコフ性</b>（Markov property）という。<InlineMath math="X_0" /> の分布 <InlineMath math="\mu(x) = \mathbb{P}(X_0 = x)" /> を<b>初期分布</b>（initial distribution）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (独立な列)">
                <p><InlineMath math="X_0, X_1, \ldots" /> が独立で、すべて分布 <InlineMath math="\nu" /> に従うとする。独立性から、条件付き確率は <InlineMath math="\mathbb{P}(X_{n+1} = y) = \nu(y)" /> である。よって <InlineMath math="p(x,y) = \nu(y)" /> をもつマルコフ連鎖で、すべての行が等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">遷移確率が時刻 <InlineMath math="n" /> によらないことに注意してください。このような連鎖を時間的に一様といいます。このコースでは、断らない限り一様な場合だけを扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限次元分布と構成</h2>

            <p className="leading-relaxed">マルコフ性は条件付き確率の言葉で述べましたが、経路の確率の積の形に言い換えることができます。こちらのほうが計算にも証明にも便利です。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (有限次元分布)">
                <p><InlineMath math="(X_n)" /> が初期分布 <InlineMath math="\mu" />、遷移確率行列 <InlineMath math="P" /> のマルコフ連鎖であることは、すべての <InlineMath math="n \geq 0" /> と <InlineMath math="x_0, \ldots, x_n" /> に対して次が成り立つことと同値である。</p>
                <BlockMath math="\begin{aligned} &\mathbb{P}(X_0 = x_0, \ldots, X_n = x_n) \\ &\quad = \mu(x_0) p(x_0, x_1) \cdots p(x_{n-1}, x_n) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>マルコフ連鎖とする。<InlineMath math="n = 0" /> は初期分布の定義である。<InlineMath math="n" /> で成り立つとする。左の事象の確率が正ならば、乗法定理により <InlineMath math="n+1" /> の場合の確率は、<InlineMath math="n" /> の場合の確率に <InlineMath math="p(x_n, x_{n+1})" /> を掛けたものになる。確率が <InlineMath math="0" /> ならば両辺とも <InlineMath math="0" /> である。</p>
                <p className="mt-2">逆に積の公式が成り立つとする。条件の事象の確率が正のとき、条件付き確率は <InlineMath math="n+1" /> の積と <InlineMath math="n" /> の積の比であり、<InlineMath math="p(x_n, y)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の要点は、条件付き確率を順に掛けていく乗法定理です。条件となる事象の確率が0になる経路は、積の中に0の遷移確率が現れる経路なので、特別扱いは要りません。この公式を使えば、どんな経路の確率も掛け算だけで求まります。</p>

            <ContentBox type="example" title="Example 1.1-3 (3日間の天気)">
                <p>天気のモデルで初日が晴れとする。晴れ、雨、晴れ、晴れと続く確率は <InlineMath math="0.2 \cdot 0.4 \cdot 0.8 = 0.064" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この定理から、連鎖の確率的な性質は、初期分布と遷移確率行列だけで決まることが分かります。では、与えられた <InlineMath math="\mu" /> と <InlineMath math="P" /> に対して、連鎖は本当に存在するのでしょうか。乱数を使って状態を順に作る方法で答えます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (乱数による漸化式)">
                <p><InlineMath math="X_0, \xi_1, \xi_2, \ldots" /> は独立で、<InlineMath math="\xi_n" /> は同じ分布に従うとする。可測な写像 <InlineMath math="f" /> により <InlineMath math="X_{n+1} = f(X_n, \xi_{n+1})" /> と定めると、<InlineMath math="(X_n)" /> はマルコフ連鎖で、遷移確率は次で与えられる。</p>
                <BlockMath math="p(x,y) = \mathbb{P}(f(x, \xi_1) = y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>事象 <InlineMath math="A = \lbrace X_0 = x_0, \ldots, X_n = x_n \rbrace" /> は <InlineMath math="X_0, \xi_1, \ldots, \xi_n" /> だけで決まるので、<InlineMath math="\xi_{n+1}" /> と独立である。<InlineMath math="A" /> の上では <InlineMath math="X_{n+1} = f(x_n, \xi_{n+1})" /> だから</p>
                <BlockMath math="\begin{aligned} &\mathbb{P}(A, X_{n+1} = y) \\ &\quad = \mathbb{P}(A) \, \mathbb{P}(f(x_n, \xi_{n+1}) = y) \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="\xi_{n+1}" /> は <InlineMath math="\xi_1" /> と同じ分布だから、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題の仮定で大切なのは、新しい乱数が過去と独立であることです。過去の乱数を使い回して次の状態を決めると、状態だけからは将来が予測できなくなり、マルコフ性は壊れます。最も基本的な例で、仮定を確かめておきます。</p>

            <ContentBox type="example" title="Example 1.1-4 (単純ランダムウォーク)">
                <p><InlineMath math="\xi_n" /> が確率 <InlineMath math="p" /> で <InlineMath math="1" />、確率 <InlineMath math="1 - p" /> で <InlineMath math="-1" /> をとるとき、<InlineMath math="X_{n+1} = X_n + \xi_{n+1}" /> は整数上のマルコフ連鎖で、<InlineMath math="p(x, x+1) = p" />、<InlineMath math="p(x, x-1) = 1 - p" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">漸化式の形に書ける列はマルコフ連鎖になります。逆に、どんな遷移確率行列も漸化式で実現できます。</p>

            <ContentBox type="theorem" title="Theorem 1.1-2 (マルコフ連鎖の存在)">
                <p><InlineMath math="S" /> 上の任意の分布 <InlineMath math="\mu" /> と遷移確率行列 <InlineMath math="P" /> に対して、初期分布 <InlineMath math="\mu" />、遷移確率行列 <InlineMath math="P" /> のマルコフ連鎖が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U_0, U_1, U_2, \ldots" /> を区間 <InlineMath math="[0,1]" /> の一様分布に従う独立な確率変数列とする。このような列は存在する（3-7 確率論I の Example 4.2-4 と §4.2 備考）。<InlineMath math="S = \lbrace s_1, s_2, \ldots \rbrace" /> と番号をつける。分布 <InlineMath math="\nu" /> と <InlineMath math="u \in [0,1)" /> に対し、<InlineMath math="\nu(s_1) + \cdots + \nu(s_k) > u" /> となる最小の <InlineMath math="k" /> の状態を <InlineMath math="g(\nu, u)" /> とする。区間の長さから <InlineMath math="g(\nu, U_n)" /> の分布は <InlineMath math="\nu" /> である。<InlineMath math="X_0 = g(\mu, U_0)" />、<InlineMath math="X_{n+1} = g(p(X_n, \cdot), U_{n+1})" /> と定めれば、Proposition 1.1-1 より求める連鎖になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明は構成的で、そのまま計算機の手続きになります。区間 <InlineMath math="[0,1]" /> を遷移確率の長さに区切り、乱数がどの区間に入るかで次の状態を選ぶだけです。2状態の場合に書き下してみます。</p>

            <ContentBox type="example" title="Example 1.1-5 (天気の乱数による実現)">
                <p>天気のモデルでは、晴れのとき <InlineMath math="u < 0.8" /> なら晴れ、そうでなければ雨とし、雨のとき <InlineMath math="u < 0.4" /> なら晴れ、そうでなければ雨とする。一様乱数の列から天気の列が作れる。</p>
            </ContentBox>

            <p className="leading-relaxed">この構成は、計算機でマルコフ連鎖を模擬する方法そのものです。第5章で扱うモンテカルロ法は、この方法で作った列を使います。また、連鎖が始点 <InlineMath math="x" /> から出発する場合の確率を <InlineMath math="\mathbb{P}_x" />、期待値を <InlineMath math="\mathbb{E}_x" /> と書きます。</p>

            <ContentBox type="remark" title="マルコフと詩の解析">
                <p>ロシアの数学者マルコフは、独立でない確率変数にも大数の法則が成り立つことを示す目的で、この考えを導入しました。1913年には、プーシキンの韻文小説の文字の並びを、母音と子音の2状態の連鎖として調べています。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、何回も移動した後の確率を、行列の冪としてまとめて計算します。そのために必要な関係式は、この節の積の公式から直ちに得られます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>遷移確率行列は、各行の和が <InlineMath math="1" /> の非負行列である。</li>
                    <li>マルコフ連鎖の経路の確率は、初期分布と遷移確率の積である（Theorem 1.1-1）。</li>
                    <li>任意の初期分布と遷移確率行列に対して、一様乱数から連鎖を構成できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
