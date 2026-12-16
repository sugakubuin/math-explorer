import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EquilibriaAndPhasePlane() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 6 までは、解を式で求めることに主眼を置いてきました。しかし非線形の方程式の多くは、解を式で表すことができません。Chapter 7 では、解の式を求めずに、解の振る舞いを定性的に調べる方法を学びます。特に「つり合いの状態から少しずれたとき、元に戻るか、離れていくか」という安定性の問題を扱います。本節では、そのための舞台となる自律系、相平面、平衡点を導入し、安定性を定義します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自律系と軌道</h2>

            <p>
                振り子や生物の個体数のように、変化の法則が時刻そのものによらない現象を考えます。このような系では独立変数を時刻 <InlineMath math="t" /> と書くのが習慣です。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (自律系)">
                <p><InlineMath math="D" /> を <InlineMath math="\mathbb{R}^n" /> の開集合とし、<InlineMath math="\boldsymbol{f} : D \to \mathbb{R}^n" /> の各成分は <InlineMath math="C^1" /> 級とする。未知のベクトル値関数 <InlineMath math="\boldsymbol{y}(t)" /> についての方程式</p>
                <BlockMath math="\frac{d\boldsymbol{y}}{dt} = \boldsymbol{f}(\boldsymbol{y})" />
                <p className="mt-2">のように、右辺が独立変数 <InlineMath math="t" /> を陽に含まない方程式を<b>自律系（autonomous system）</b>という。右辺が <InlineMath math="t" /> を陽に含む方程式は<b>非自律系</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (自律系かどうかの判定)">
                <p>(1) ロジスティック方程式 <InlineMath math="y' = y(1 - y)" /> は、右辺が <InlineMath math="y" /> だけで決まるので、<InlineMath math="n = 1" /> の自律系である。</p>
                <p className="mt-2">(2) <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -\sin y_1" /> は <InlineMath math="n = 2" /> の自律系である。</p>
                <p className="mt-2">(3) <InlineMath math="y' = ty" /> は右辺が <InlineMath math="t" /> を含むので自律系でない。</p>

            </ContentBox>

            <p>
                自律系の解についても、存在・一意性と延長の理論がそのまま使えます。§2.3 の最後の Remark で述べたように、Theorem 2.3-1 と Theorem 2.3-2 は絶対値をユークリッドノルムに置き換えればベクトル値でも成り立ちます。Theorem 3.4-1 も、閉長方形を閉直方体に置き換えれば同じ証明でベクトル値の場合に成り立ちます。<InlineMath math="\boldsymbol{f}" /> が <InlineMath math="C^1" /> 級なので、任意の初期値 <InlineMath math="\boldsymbol{y}(t_0) = \boldsymbol{y}_0 \in D" /> に対し最大解がただ一つ存在します。自律系の解には、次の特徴的な性質があります。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (時間の平行移動)">
                <p><InlineMath math="\boldsymbol{\phi}(t)" /> が区間 <InlineMath math="I" /> 上で自律系 <InlineMath math="\boldsymbol{y}' = \boldsymbol{f}(\boldsymbol{y})" /> の解ならば、任意の定数 <InlineMath math="c" /> について <InlineMath math="\boldsymbol{\psi}(t) = \boldsymbol{\phi}(t + c)" /> は区間 <InlineMath math="I - c = \{t - c : t \in I\}" /> 上の解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>合成関数の微分法より、<InlineMath math="t \in I - c" /> について</p>
                <BlockMath math="\boldsymbol{\psi}'(t) = \boldsymbol{\phi}'(t + c) = \boldsymbol{f}(\boldsymbol{\phi}(t + c)) = \boldsymbol{f}(\boldsymbol{\psi}(t))" />
                <p className="mt-2">である。右辺が <InlineMath math="t" /> を陽に含まないことを使った。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この性質により、自律系では「いつ出発したか」は本質的でなく、「どこを通るか」が重要になります。そこで、解を時刻を忘れた曲線として眺めることにします。
            </p>

            <ContentBox type="definition" title="Definition 7.1-2 (相空間と軌道)">
                <p>自律系の未知関数の値が属する空間 <InlineMath math="\mathbb{R}^n" /> を<b>相空間（phase space）</b>といい、特に <InlineMath math="n = 2" /> のとき<b>相平面（phase plane）</b>という。最大解 <InlineMath math="\boldsymbol{\phi}" /> の値の集合 <InlineMath math="\{\boldsymbol{\phi}(t)\}" /> を、<InlineMath math="t" /> が増える向きを考えた曲線とみなしたものを<b>軌道（orbit）</b>または<b>解軌道</b>という。代表的な軌道を相空間に描いた図を<b>相図（phase portrait）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (円を描く軌道)">
                <p>自律系 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -y_1" /> を考える。解に沿って</p>
                <BlockMath math="\frac{d}{dt}(y_1^2 + y_2^2) = 2y_1y_2 + 2y_2(-y_1) = 0" />
                <p className="mt-2">であるから、<InlineMath math="y_1^2 + y_2^2" /> は一定である。初期値が <InlineMath math="(r, 0)" />（<InlineMath math="r > 0" />）の解は <InlineMath math="(r\cos t, -r\sin t)" /> であり、軌道は半径 <InlineMath math="r" /> の円を時計回りに回る。相図は原点を中心とする同心円の族になる。</p>

            </ContentBox>

            <p>
                Example 7.1-2 の相図では、異なる円どうしは交わりません。これは偶然ではなく、一意性定理から導かれる一般的な性質です。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-2 (軌道は交わらない)">
                <p>自律系の二つの最大解 <InlineMath math="\boldsymbol{\phi}" />、<InlineMath math="\boldsymbol{\psi}" /> の軌道が共通の点を一つでももてば、二つの軌道は集合として一致する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{\phi}(t_1) = \boldsymbol{\psi}(t_2)" /> とし、<InlineMath math="\boldsymbol{\chi}(t) = \boldsymbol{\psi}(t + t_2 - t_1)" /> とおく。Proposition 7.1-1 より <InlineMath math="\boldsymbol{\chi}" /> は解であり、時間をずらしただけなので最大解でもある。<InlineMath math="\boldsymbol{\chi}(t_1) = \boldsymbol{\psi}(t_2) = \boldsymbol{\phi}(t_1)" /> であるから、<InlineMath math="\boldsymbol{\chi}" /> と <InlineMath math="\boldsymbol{\phi}" /> は同じ初期値 <InlineMath math="\boldsymbol{y}(t_1) = \boldsymbol{\phi}(t_1)" /> をもつ最大解である。Theorem 3.4-1 (1)（ベクトル版）より最大解はただ一つなので <InlineMath math="\boldsymbol{\chi} = \boldsymbol{\phi}" /> である。<InlineMath math="\boldsymbol{\chi}" /> と <InlineMath math="\boldsymbol{\psi}" /> の値の集合は同じなので、<InlineMath math="\boldsymbol{\phi}" /> と <InlineMath math="\boldsymbol{\psi}" /> の軌道は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平衡点</h2>

            <p>
                軌道の中で最も単純なのは、1点にとどまり続けるものです。これがつり合いの状態にあたります。
            </p>

            <ContentBox type="definition" title="Definition 7.1-3 (平衡点)">
                <p><InlineMath math="\boldsymbol{f}(\boldsymbol{y}^*) = \boldsymbol{0}" /> をみたす点 <InlineMath math="\boldsymbol{y}^* \in D" /> を、自律系 <InlineMath math="\boldsymbol{y}' = \boldsymbol{f}(\boldsymbol{y})" /> の<b>平衡点（equilibrium point）</b>という。<b>固定点（fixed point）</b>、<b>臨界点（critical point）</b>、<b>定常点（stationary point）</b>とも呼ぶ。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.1-3 (振り子の平衡点)">
                <p>長さ <InlineMath math="l" /> の振り子の振れ角 <InlineMath math="\theta(t)" /> は、時間の単位を適当に選ぶと <InlineMath math="\theta'' + \sin\theta = 0" /> をみたす。<InlineMath math="y_1 = \theta" />、<InlineMath math="y_2 = \theta'" />（角速度）とおくと、自律系</p>
                <BlockMath math="\begin{pmatrix} y_1 \\ y_2 \end{pmatrix}' = \begin{pmatrix} y_2 \\ -\sin y_1 \end{pmatrix}" />
                <p className="mt-2">を得る。平衡点は <InlineMath math="y_2 = 0" /> かつ <InlineMath math="\sin y_1 = 0" /> をみたす点、すなわち <InlineMath math="(n\pi, 0)" />（<InlineMath math="n \in \mathbb{Z}" />）である。<InlineMath math="n" /> が偶数なら振り子が真下に静止した状態、<InlineMath math="n" /> が奇数なら真上に倒立して静止した状態を表す。</p>

            </ContentBox>

            <p>
                平衡点の定義は <InlineMath math="\boldsymbol{f}" /> の零点という代数的な条件ですが、微分方程式の言葉では次のように言い換えられます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-3 (平衡点と定数解)">
                <p><InlineMath math="\boldsymbol{y}^* \in D" /> が平衡点であることと、定数関数 <InlineMath math="\boldsymbol{y}(t) = \boldsymbol{y}^*" /> が <InlineMath math="\mathbb{R}" /> 上の解であることは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定数関数の導関数は <InlineMath math="\boldsymbol{0}" /> である。したがって定数関数 <InlineMath math="\boldsymbol{y}^*" /> が解であることは <InlineMath math="\boldsymbol{0} = \boldsymbol{f}(\boldsymbol{y}^*)" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Proposition 7.1-2 と合わせると、平衡点でない点から出発した解は、有限の時間で平衡点に到達することはありません。平衡点の軌道は1点だけからなり、他の軌道と交わらないからです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">安定性の定義</h2>

            <p>
                真下に静止した振り子を少し揺らしても、振り子は真下の近くで揺れ続けます。一方、真上に倒立した振り子は、わずかなずれで倒れてしまいます。この違いを数学的に定式化したのが、リャプノフによる安定性の定義です。
            </p>

            <ContentBox type="definition" title="Definition 7.1-4 (安定性)">
                <p><InlineMath math="\boldsymbol{y}^*" /> を自律系 <InlineMath math="\boldsymbol{y}' = \boldsymbol{f}(\boldsymbol{y})" /> の平衡点とし、<InlineMath math="\boldsymbol{\phi}(t; \boldsymbol{y}_0)" /> を <InlineMath math="\boldsymbol{\phi}(0) = \boldsymbol{y}_0" /> をみたす最大解とする。</p>
                <p className="mt-2">(1) 任意の <InlineMath math="\varepsilon > 0" /> に対しある <InlineMath math="\delta > 0" /> が存在して、<InlineMath math="|\boldsymbol{y}_0 - \boldsymbol{y}^*| < \delta" /> ならば <InlineMath math="\boldsymbol{\phi}(t; \boldsymbol{y}_0)" /> はすべての <InlineMath math="t \geq 0" /> で定義され、</p>
                <BlockMath math="|\boldsymbol{\phi}(t; \boldsymbol{y}_0) - \boldsymbol{y}^*| < \varepsilon" />
                <p>をみたすとき、<InlineMath math="\boldsymbol{y}^*" /> は<b>安定（stable、リャプノフの意味で安定）</b>であるという。</p>
                <p className="mt-2">(2) <InlineMath math="\boldsymbol{y}^*" /> が安定であり、さらにある <InlineMath math="\delta_0 > 0" /> が存在して、<InlineMath math="|\boldsymbol{y}_0 - \boldsymbol{y}^*| < \delta_0" /> ならば <InlineMath math="t \to \infty" /> で <InlineMath math="\boldsymbol{\phi}(t; \boldsymbol{y}_0) \to \boldsymbol{y}^*" /> となるとき、<InlineMath math="\boldsymbol{y}^*" /> は<b>漸近安定（asymptotically stable）</b>であるという。</p>
                <p className="mt-2">(3) 安定でない平衡点を<b>不安定（unstable）</b>であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.1-4 (安定性の判定)">
                <p>(1) <InlineMath math="y' = -y" /> の平衡点 <InlineMath math="0" /> は漸近安定である。解は <InlineMath math="\phi(t) = y_0e^{-t}" /> なので、<InlineMath math="t \geq 0" /> で <InlineMath math="|\phi(t)| \leq |y_0|" /> であり、<InlineMath math="\delta = \varepsilon" /> とすれば安定性の条件をみたす。さらに <InlineMath math="\phi(t) \to 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -y_1" /> の平衡点 <InlineMath math="(0, 0)" /> は安定だが漸近安定でない。Example 7.1-2 より <InlineMath math="|\boldsymbol{\phi}(t)| = |\boldsymbol{y}_0|" /> が一定なので <InlineMath math="\delta = \varepsilon" /> とすれば安定である。しかし <InlineMath math="\boldsymbol{y}_0 \neq \boldsymbol{0}" /> なら <InlineMath math="|\boldsymbol{\phi}(t)|" /> は 0 に近づかない。</p>
                <p className="mt-2">(3) <InlineMath math="y' = y" /> の平衡点 <InlineMath math="0" /> は不安定である。<InlineMath math="\varepsilon = 1" /> とすると、どんな <InlineMath math="\delta > 0" /> に対しても <InlineMath math="y_0 = \delta/2" /> の解 <InlineMath math="\phi(t) = (\delta/2)e^t" /> は、<InlineMath math="t > \ln(2/\delta)" /> で <InlineMath math="|\phi(t)| > 1" /> となる。</p>

            </ContentBox>

            <p>
                三つの例は、安定性の定義が区別する三つの状況を代表しています。定義の意味をあらためて言葉で整理しておきます。
            </p>

            <ContentBox type="remark" title="安定と漸近安定の違い">
                <p>安定とは「平衡点の十分近くから出発すれば、いつまでも近くにとどまる」こと、漸近安定とは「さらに最終的には平衡点に戻っていく」ことです。摩擦のない振り子の真下の平衡点は、揺れが続くので安定ですが漸近安定ではありません（Example 7.4-1）。摩擦があると揺れが減衰して漸近安定になります（Example 7.2-4）。真上に倒立した平衡点はどちらでもなく、不安定の典型例です（Example 7.4-2）。不安定の定義は「安定でない」ことなので、近くから出発したある解が、決まった距離 <InlineMath math="\varepsilon" /> の外に出ていくことを示せば証明できます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「平衡点と相平面」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「線形化と局所安定性」を扱います。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>右辺が時刻を陽に含まない方程式 <InlineMath math="\boldsymbol{y}' = \boldsymbol{f}(\boldsymbol{y})" /> を自律系といい、解を時間方向に平行移動したものも解である（Proposition 7.1-1）。</li>
                    <li>解の値の描く曲線を軌道といい、異なる軌道は交わらない（Proposition 7.1-2）。</li>
                    <li><InlineMath math="\boldsymbol{f}(\boldsymbol{y}^*) = \boldsymbol{0}" /> となる点を平衡点といい、定数解に対応する（Proposition 7.1-3）。</li>
                    <li>平衡点の近くから出発した解がいつまでも近くにとどまるとき安定、さらに平衡点に収束するとき漸近安定という。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
