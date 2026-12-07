import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ApplicationsAndIndependenceOfChoice() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">選択公理は、多くの分野で欠かせない存在定理を与える一方、直観に反する帰結ももたらします。本節ではその両面を見た後、選択公理が ZF の他の公理から独立していることを紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">選択公理の帰結</h2>
            <p className="leading-relaxed">まず、線形代数の基本的な定理です。体 <InlineMath math="K" /> 上のベクトル空間の<b>基底（basis、ハメル基底）</b>とは、一次独立で、有限個の一次結合で全体を生成する部分集合です。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (基底の存在)">
                <p>任意の体上の任意のベクトル空間は、基底をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一次独立な部分集合の全体を包含で順序づける。鎖の合併は一次独立である。一次関係式は有限個のベクトルしか含まず、それらは鎖の一つの要素に含まれるからである（空の鎖には空集合が上界となる）。ツォルンの補題により、極大な一次独立集合 <InlineMath math="B" /> がある。<InlineMath math="B" /> で生成されないベクトル <InlineMath math="v" /> があれば、<InlineMath math="B \cup \{v\}" /> は一次独立となり極大性に反する。よって <InlineMath math="B" /> は基底である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.3-1 (有理数体上の実数)">
                <p><InlineMath math="\mathbb{R}" /> を <InlineMath math="\mathbb{Q}" /> 上のベクトル空間とみると、基底が存在する。基底を使うと、<InlineMath math="f(x + y) = f(x) + f(y)" /> を満たすのに <InlineMath math="f(x) = cx" /> の形でない関数が作れる。そのような関数はどの区間でも有界でない。</p>
            </ContentBox>
            <p className="leading-relaxed">次は、長さをもたない集合の存在です。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (ヴィタリの定理)">
                <p>AC を仮定すると、ルベーグ可測でない <InlineMath math="\mathbb{R}" /> の部分集合が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x, y \in [0, 1]" /> に対し、<InlineMath math="x - y \in \mathbb{Q}" /> を同値関係とする。AC により、各同値類から1点ずつ選んだ集合 <InlineMath math="V" /> をとる。<InlineMath math="[-1, 1]" /> の有理数を <InlineMath math="q_1, q_2, \dots" /> と並べ、<InlineMath math="V_n = V + q_n" /> とする。<InlineMath math="V_n" /> は互いに交わらず、次の包含が成り立つ。</p>
                <BlockMath math="[0, 1] \subseteq \bigcup_{n} V_n \subseteq [-1, 2]" />
                <p><InlineMath math="V" /> が可測ならば、平行移動不変性により <InlineMath math="V_n" /> の測度はすべて <InlineMath math="V" /> の測度 <InlineMath math="m" /> に等しい。可算加法性により <InlineMath math="\displaystyle 1 \leq \sum_n m \leq 3" /> となる。<InlineMath math="m = 0" /> なら和は <InlineMath math="0" />、<InlineMath math="m > 0" /> なら和は無限大なので、どちらも不可能である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 7.3-2 (測度の理論との関係)">
                <p>3-3 測度論で扱うルベーグ測度は、すべての部分集合には定義できない。可測集合の族（シグマ加法族）を指定する理由の一つがここにある。</p>
            </ContentBox>
            <p className="leading-relaxed">空間ではさらに劇的な現象が起こります。</p>

            <ContentBox type="theorem" title="Theorem 7.3-3 (バナッハ＝タルスキーの定理)">
                <p>AC を仮定すると、3次元の単位球体は有限個の部分に分割でき、それらを回転と平行移動で動かして組み直すと、単位球体2個が得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。完全な証明は群の作用の詳しい議論を要するので省略する。まず、3次元の回転群の中に、2つの回転で生成される自由群が存在する。自由群は、その元を先頭の文字で分類すると、いくつかの部分を取り出して群全体を2回作れるという性質（逆説的分割）をもつ。この分割を、球面への作用の各軌道から AC で代表点を選ぶことで、球面に移す。最後に、中心や固定点などの例外の点を、回転でずらして吸収する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">例を通して、内容を確認しましょう。</p>

            <ContentBox type="example" title="Example 7.3-3 (体積はどこから来るのか)">
                <p>分割した各部分はルベーグ可測でないので、体積が定義されない。したがって「体積の和が保存される」という議論は適用できず、矛盾は生じない。平面では、同様の分割は不可能であることが知られている。</p>
            </ContentBox>
            <p className="leading-relaxed">これらの帰結は、AC を疑う理由にも見えます。では AC は、ZF から証明や反証ができるのでしょうか。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">選択公理の独立性</h2>
            <p className="leading-relaxed">理論 <InlineMath math="T" /> から文 <InlineMath math="\sigma" /> が証明も反証もできないとき、<InlineMath math="\sigma" /> は <InlineMath math="T" /> から<b>独立（independent）</b>であるといいます。</p>

            <ContentBox type="theorem" title="Theorem 7.3-4 (ゲーデルとコーエンの定理)">
                <p>ZF が無矛盾ならば、ZF から AC は証明も反証もできない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。完全な証明は公理的集合論の準備を要するので省略する。反証できないこと：ゲーデル（1938年）は、ZF のモデルの中で、下の段階から論理式で定義できる集合だけを集めた<b>構成可能宇宙</b> <InlineMath math="L" /> を作った。<InlineMath math="L" /> は ZF を満たし、定義の仕方を並べることで整列順序が与えられるので、AC も満たす。</p>
                <p>証明できないこと：コーエン（1963年）は、<b>強制法（forcing）</b>により、ZF のモデルに新しい集合を付け加え、AC が成り立たないモデルを構成した。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.3-4 (相対的無矛盾性)">
                <p>定理の前半から、ZF が無矛盾ならば ZFC も無矛盾である。したがって、AC を使ったことで新たに矛盾が生じる心配はない。</p>
            </ContentBox>
            <p className="leading-relaxed">AC が独立である以上、採用するかどうかは公理の選択です。現代の数学の大部分は ZFC を標準の土台としています。</p>

            <ContentBox type="remark" title="選択公理を弱めた原理">
                <p>解析学の多くの場面で必要なのは、可算個の集合から選ぶ<b>可算選択公理</b>や、順に選んでいく<b>従属選択公理</b>です。たとえば「可算個の可算集合の合併は可算」の証明には、可算選択公理を使います。なお、「<InlineMath math="\mathbb{R}" /> の部分集合がすべて可測」というモデルは ZF と従属選択公理の上で作れますが、ソロヴェイのこの結果には、到達不能基数の存在という追加の仮定が必要です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>AC を使うと、任意のベクトル空間に基底があることが示せる。</li>
                    <li>AC は、ルベーグ非可測集合やバナッハ＝タルスキーの分割の存在も導く。</li>
                    <li>ZF が無矛盾なら、AC は ZF から独立である。</li>
                    <li>独立性の証明には、構成可能宇宙と強制法が使われる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
