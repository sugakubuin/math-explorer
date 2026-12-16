import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421c } from '../figures/Figures';

export default function UniversalMachine() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">チューリング機械は有限の表で記述できます。有限の記述は自然数に符号化できます。すると、機械の番号を入力として受け取り、その機械の動作をなぞる機械が考えられます。1台で何でも実行できる機械、つまり今日のコンピュータの原型です。</p>

            <p className="leading-relaxed">この節では、符号化が原始再帰関数の範囲でできることを確かめます。そこから、チューリング計算可能な関数が部分再帰的であること、万能な部分再帰関数があること、の2つが同時に得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">機械と計算の符号化</h2>

            <p className="leading-relaxed">状態は <InlineMath math="0" /> から番号を付け、初期状態を <InlineMath math="0" /> とします。記号も番号にし、<InlineMath math="0" /> を空白、<InlineMath math="1" /> を数の表現に使う記号とします。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (機械の番号)">
                <p>遷移 <InlineMath math="\delta(q, a) = (q', a', D)" /> を5つ組の符号 <InlineMath math="\langle q, a, q', a', d \rangle" />（<InlineMath math="d" /> は <InlineMath math="L" /> なら <InlineMath math="0" />、<InlineMath math="R" /> なら <InlineMath math="1" />）で表し、それらの列の符号 <InlineMath math="e" /> を機械の<b>番号</b>（index）という。任意の自然数 <InlineMath math="e" /> は、次の約束で1つの機械とみなす。<InlineMath math="(q, a)" /> で始まる5つ組のうち最初のものを遷移とし、なければ停止する。記号の種類の個数 <InlineMath math="b" /> は、<InlineMath math="e + 2" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (番号の例)">
                <p><InlineMath math="\delta(0, 1) = (0, 1, R)" /> だけをもつ機械は、5つ組 <InlineMath math="(0, 1, 0, 1, 1)" /> の符号を <InlineMath math="t" /> として、番号 <InlineMath math="\langle t \rangle = 2^{t+1}" /> をもつ。この機械は入力の <InlineMath math="1" /> の塊を右へ通り抜けて、空白を読んだところで停止する。番号 <InlineMath math="1" />（空列の符号）は、ただちに停止する機械である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、計算の途中の状態を1つの数にします。ヘッドの左右のテープを、<InlineMath math="b" /> 進法の数として読むのが要点です。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (時点表示の符号)">
                <p>状態 <InlineMath math="q" />、読んでいる記号 <InlineMath math="a" /> の時点表示を <InlineMath math="\langle q, a, u, v \rangle" /> で表す。ここで <InlineMath math="u" /> は、ヘッドの左側の記号を <InlineMath math="a_1, a_2, \dots" />（近い順）として <InlineMath math="\displaystyle u = \sum_{i \geq 1} a_i b^{i-1}" /> とする。<InlineMath math="v" /> は右側を同様に読んだ数である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (右へ1マス動く)">
                <p>書き込んだ記号を <InlineMath math="a'" /> として右へ動くと、左側の数は <InlineMath math="u' = a' + b u" />、読む記号は <InlineMath math="v" /> を <InlineMath math="b" /> で割った余り、右側の数は <InlineMath math="v" /> を <InlineMath math="b" /> で割った商になる。<InlineMath math="b = 2" />、<InlineMath math="u = 0" />、<InlineMath math="a' = 1" />、<InlineMath math="v = 3" />（右に <InlineMath math="11" /> がある）なら、<InlineMath math="u' = 1" />、読む記号は <InlineMath math="1" />、<InlineMath math="v' = 1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標準形定理と万能機械</h2>

            <p className="leading-relaxed">移動が割り算と掛け算で書けたので、1ステップの変化は原始再帰関数になります。これをつなげると、計算の全過程が1つの述語にまとまります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (クリーネの標準形定理)">
                <p>各 <InlineMath math="n \geq 1" /> に対して、原始再帰的述語 <InlineMath math="T_n(e, \vec{x}, s)" /> と原始再帰関数 <InlineMath math="U" /> があり、番号 <InlineMath math="e" /> の機械が計算する <InlineMath math="n" /> 変数の部分関数は次の式で表される。</p>
                <BlockMath math="\varphi_e^{(n)}(\vec{x}) \simeq U(\mu s \, T_n(e, \vec{x}, s))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>時点表示の符号 <InlineMath math="c" /> と番号 <InlineMath math="e" /> に対して、次の時点表示を返す関数 <InlineMath math="N(e, c)" /> を考える。適用できる5つ組の探索は有界で、書き換えと移動は割り算、余り、掛け算、足し算なので、<InlineMath math="N" /> は原始再帰的である。適用できる遷移がないときは <InlineMath math="N(e, c) = c" /> とする。初期時点表示 <InlineMath math="I_n(\vec{x})" /> も原始再帰的である。<InlineMath math="t" /> ステップ後の時点表示 <InlineMath math="C(e, \vec{x}, t)" /> は、<InlineMath math="C(e, \vec{x}, 0) = I_n(\vec{x})" />、<InlineMath math="C(e, \vec{x}, t + 1) = N(e, C(e, \vec{x}, t))" /> で定まるから原始再帰的である。</p>
                <p className="mt-2"><InlineMath math="T_n(e, \vec{x}, s)" /> を「<InlineMath math="t = (s)_0" /> として、<InlineMath math="(s)_1 = C(e, \vec{x}, t)" />、<InlineMath math="(s)_2 = e + 2" /> であり、この時点表示に適用できる遷移がない」と定める。<InlineMath math="U(s)" /> は、<InlineMath math="(s)_1" /> の表すテープを <InlineMath math="(s)_2" /> 進法で読んだときの <InlineMath math="1" /> の個数とする。各桁を有界な和で数えればよいので、<InlineMath math="U" /> は原始再帰的である。停止する計算があれば <InlineMath math="s = \langle t, C(e, \vec{x}, t), e + 2 \rangle" /> が述語をみたし、停止後の時点表示は変わらないので、どの <InlineMath math="s" /> を選んでも <InlineMath math="U(s)" /> は同じ出力になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\varphi_e^{(n)}" /> の <InlineMath math="n = 1" /> の場合は、単に <InlineMath math="\varphi_e" /> と書きます。この定理には2つの読み方があります。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (万能性)">
                <p>チューリング計算可能な部分関数は部分再帰的である。また、2変数の部分再帰関数 <InlineMath math="\Phi(e, x) \simeq \varphi_e(x)" /> があり、これを計算する<b>万能チューリング機械</b>（universal Turing machine）が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>標準形の式の右辺は、原始再帰的述語の最小化と原始再帰関数の合成だから、部分再帰的である。<InlineMath math="e" /> も変数とみれば、<InlineMath math="\Phi(e, x) \simeq U(\mu s \, T_1(e, x, s))" /> は部分再帰関数である。前節の定理により、<InlineMath math="\Phi" /> を計算するチューリング機械がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">万能性が述べる内容を、番号の働きに注目して確かめます。</p>

            <ContentBox type="example" title="Example 1.4-3 (最小化は1回でよい)">
                <p>どんな部分再帰関数も、原始再帰関数の計算と、ただ1回の上限なしの探索、そして原始再帰関数の適用で表せる。たとえばアッカーマン関数は、全域であるが、この形では「正しい表を含む計算の記録」を探す1回の探索になる。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>万能機械は、番号 <InlineMath math="e" /> と入力 <InlineMath math="x" /> を受け取り、番号 <InlineMath math="e" /> の機械の計算を模倣する</>}>
                <Fig421c />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメータ定理</h2>

            <p className="leading-relaxed">2変数の関数の片方の値を固定すると、1変数の関数になります。その番号が、固定する値から機械的に求まることを示します。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (パラメータ定理)">
                <p>原始再帰関数 <InlineMath math="s(e, x)" /> があって、すべての <InlineMath math="y" /> で次が成り立つ。これを<b>パラメータ定理</b>（s-m-n 定理）という。</p>
                <BlockMath math="\varphi_{s(e, x)}(y) \simeq \varphi_e^{(2)}(x, y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>番号 <InlineMath math="s(e, x)" /> の機械を次のように作る。入力 <InlineMath math="y" /> の塊の左へ、空白を1個あけて <InlineMath math="1" /> を <InlineMath math="x + 1" /> 個書き、その左端にヘッドを置く。これは <InlineMath math="x" /> に応じて <InlineMath math="x + 3" /> 個程度の状態を一列に使えば書ける。続いて、番号 <InlineMath math="e" /> の機械の状態番号を一斉に一定数ずらした遷移を実行する。こうして元の機械の2変数の初期時点表示が再現される。できた遷移の列の符号は、<InlineMath math="e" /> と <InlineMath math="x" /> から有界な操作で計算できるので、<InlineMath math="s" /> は原始再帰的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の例は、引数の片方を固定する操作を具体的な関数で示します。</p>

            <ContentBox type="example" title="Example 1.4-4 (定数を埋め込む)">
                <p><InlineMath math="e" /> を加法 <InlineMath math="\varphi_e^{(2)}(x, y) = x + y" /> の番号とする。<InlineMath math="s(e, 3)" /> は、<InlineMath math="y \mapsto 3 + y" /> を計算する機械の番号である。<InlineMath math="s(e, x)" /> は <InlineMath math="x" /> の原始再帰関数なので、「<InlineMath math="x" /> を足すプログラム」を <InlineMath math="x" /> から自動生成できる。</p>
            </ContentBox>

            <p className="leading-relaxed">パラメータ定理は、プログラムを入力とするプログラムを作る道具です。次の章では、この道具が決定不可能性の証明のほぼすべてで使われます。</p>

            <ContentBox type="remark" title="プログラムとデータの区別がないこと">
                <p>万能機械にとって、機械の番号 <InlineMath math="e" /> はただの入力データです。同じ数がプログラムにもデータにもなるというこの見方は、プログラムを記憶装置に置く現代の計算機の設計につながりました。一方で、自分自身の番号を入力にできることが、次章の否定的な結果の源にもなります。</p>
            </ContentBox>

            <p className="leading-relaxed">番号と機械の対応が整ったので、第2章ではこれを道具にして限界を調べます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>機械と時点表示は自然数に符号化でき、1ステップの変化は原始再帰的である。</li>
                    <li>標準形定理により、すべてのチューリング計算可能な関数は部分再帰的で、万能関数が存在する。</li>
                    <li>パラメータ定理により、引数を固定した関数の番号は原始再帰的に求まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
