import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421e } from '../figures/Figures';

export default function HaltingProblem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">プログラムを書いていると、実行がいつまでも終わらないことがあります。待っていればいずれ終わるのか、永久に回り続けるのかを、実行する前に判定してくれる道具があれば便利です。この章の最初の結論は、そのような道具は原理的に作れない、というものです。</p>

            <p className="leading-relaxed">前の章で、機械には番号が付き、番号 <InlineMath math="x" /> の機械が計算する部分関数を <InlineMath math="\varphi_x" /> と書きました。番号はただの自然数なので、機械 <InlineMath math="x" /> に入力 <InlineMath math="x" /> 自身を与えることができます。この自己適用が、証明の中心になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">停止問題</h2>

            <p className="leading-relaxed">問題を集合の形で定式化します。集合の所属を判定するアルゴリズムがあるか、と問う形にすると、前章の言葉がそのまま使えます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (停止問題)">
                <p>次の2つの集合を考える。<InlineMath math="\varphi_e(x) \downarrow" /> は、番号 <InlineMath math="e" /> の機械が入力 <InlineMath math="x" /> で停止することを意味する。</p>
                <BlockMath math="\begin{aligned} K &= \{ x : \varphi_x(x) \downarrow \}, \\ K_0 &= \{ \langle e, x \rangle : \varphi_e(x) \downarrow \} \end{aligned}" />
                <p className="mt-2">与えられた <InlineMath math="e, x" /> に対して <InlineMath math="\langle e, x \rangle \in K_0" /> かどうかを判定する問題を<b>停止問題</b>（halting problem）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (停止する番号と停止しない番号)">
                <p>番号 <InlineMath math="1" /> の機械は遷移をもたないので、どの入力でもただちに停止する。よって <InlineMath math="1 \in K" /> である。一方、<InlineMath math="0" /> と <InlineMath math="1" /> のどちらを読んでも状態 <InlineMath math="0" /> のまま右へ動く機械は、どの入力でも停止しないので、その番号は <InlineMath math="K" /> に属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">個々の機械については、このように中身を調べて判定できることがあります。問題は、すべての番号に通用する1つの方法があるかどうかです。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (停止問題の決定不可能性)">
                <p><InlineMath math="K" /> は再帰的でない。したがって <InlineMath math="K_0" /> も再帰的でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> が再帰的だと仮定する。このとき次の部分関数 <InlineMath math="f" /> は部分再帰的である。<InlineMath math="x \notin K" /> なら <InlineMath math="f(x) = 0" />、<InlineMath math="x \in K" /> なら <InlineMath math="f(x)" /> は定義されない。実際、<InlineMath math="f(x) \simeq \mu y \, [\chi_K(x) = 0]" /> と書ける。<InlineMath math="f" /> の番号を <InlineMath math="e" /> とする。定義により次が成り立つ。</p>
                <BlockMath math="\varphi_e(e) \downarrow \iff f(e) \downarrow \iff e \notin K" />
                <p className="mt-2">一方、<InlineMath math="K" /> の定義から <InlineMath math="\varphi_e(e) \downarrow" /> は <InlineMath math="e \in K" /> と同値なので、矛盾する。<InlineMath math="K" /> の判定は <InlineMath math="x \in K \iff \langle x, x \rangle \in K_0" /> により <InlineMath math="K_0" /> の判定に帰着するから、<InlineMath math="K_0" /> も再帰的でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">判定器があると仮定すると、「判定器の答えの逆をする」プログラムが書けてしまう、というのが証明の骨格です。表にすると対角線論法そのものです。</p>

            <Figure label="Figure 2.1-1" caption={<>停止するかどうかを並べた表の模式図。対角線を反転した列は、どの行とも一致しない</>}>
                <Fig421e />
            </Figure>

            <ContentBox type="example" title="Example 2.1-2 (対角線の反転)">
                <p>第 <InlineMath math="e" /> 行が <InlineMath math="x = 0, 1, 2" /> で「停、否、停」と始まる表を考える。対角線を反転した列は、第 <InlineMath math="e" /> 列で第 <InlineMath math="e" /> 行と必ず異なる。行はすべての機械を尽くしているので、反転した列を実現する機械はない。反転した列を作るには対角線の値を知る必要があるので、判定器の存在と両立しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">決定不可能性の意味</h2>

            <p className="leading-relaxed">判定はできなくても、停止することの確認はできます。実際に動かして、止まるのを待てばよいからです。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (停止の確認)">
                <p>部分再帰関数 <InlineMath math="h" /> で、<InlineMath math="x \in K" /> なら <InlineMath math="h(x) = 1" />、<InlineMath math="x \notin K" /> なら <InlineMath math="h(x)" /> が定義されないものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h(x) = S(Z(\varphi_x(x)))" /> とすればよい。万能性により <InlineMath math="x \mapsto \varphi_x(x)" /> は部分再帰的で、合成の約束により <InlineMath math="h(x)" /> は <InlineMath math="\varphi_x(x)" /> が定義されるときに限り値 <InlineMath math="1" /> をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">つまり困難は、「止まらない」と確定させることにあります。どれだけ待っても、次の瞬間に止まる可能性が残るからです。この非対称性は、次の節で集合の2つの性質として整理します。</p>

            <p className="leading-relaxed">全域関数へ拡張できるかという形でも、同じ障害が現れます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (拡張できない部分関数)">
                <p>部分再帰関数 <InlineMath math="g(x) \simeq \varphi_x(x) + 1" /> を拡張する全域の再帰関数は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>全域の再帰関数 <InlineMath math="f" /> が <InlineMath math="g" /> を拡張するとし、その番号を <InlineMath math="e" /> とする。<InlineMath math="f" /> は全域なので <InlineMath math="\varphi_e(e)" /> は定義される。よって <InlineMath math="g(e) = \varphi_e(e) + 1" /> も定義され、拡張であることから <InlineMath math="f(e) = g(e)" /> である。すると <InlineMath math="\varphi_e(e) = \varphi_e(e) + 1" /> となって矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">打ち切りによる近似がなぜうまくいかないかを、例で具体的に見ます。</p>

            <ContentBox type="example" title="Example 2.1-3 (打ち切りの失敗)">
                <p><InlineMath math="g" /> が定義されない入力に <InlineMath math="0" /> を返せば全域関数は得られる。しかしその関数は再帰的でない。定義されるかどうかを判定する手段がないからである。一定のステップ数で打ち切ると再帰的にはなるが、今度は打ち切りより長くかかる入力で <InlineMath math="g" /> と食い違う。</p>
            </ContentBox>

            <p className="leading-relaxed">この結果から、プログラムの停止を完全に検査する道具は作れないと分かります。実用の検証ツールは、判定できない場合を認めるか、対象のプログラムを制限しています。</p>

            <ContentBox type="remark" title="特定の問題が難しいこととの違い">
                <p>決定不可能とは、すべての入力に正しく答える1つの手順がないことです。特定の機械が停止するかという問いは、答えが「はい」か「いいえ」に決まっています。ただ、その答えを見つける一般的な方法がありません。小さな機械でも、停止するかどうかが未解決の数学の問題と同じ難しさをもつ例が知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">停止問題の決定不可能性は、この章のほとんどすべての結果の出発点です。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="K = \{ x : \varphi_x(x) \downarrow \}" /> は再帰的でない。証明は対角線論法による。</li>
                    <li>停止することは実行して確認できるが、停止しないことは一般に確認できない。</li>
                    <li><InlineMath math="\varphi_x(x) + 1" /> は、全域の再帰関数に拡張できない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
